#!/usr/bin/env python3
"""Course-owned converter: CISSP provided question set -> content/study-spa/quiz_data_full.js.

Inputs (read only, from the owner's study repo H:\\COURSES\\ISC2\\CISSP, committed versions):
  practice-exams/CISSP_QUESTIONS_ANSWERS.md   484 items (PDF extraction, community vote shares)
  practice-exams/CISSP_EXPLANATIONS.md         validated key + explanation per item, flags (⚠)
  bank-rulings.json (course: content/src/bank-rulings.json)  rulings on the flagged items: keep / change / retire
Output: quiz_data_full.js (nums 1000 + Q), plus a report on stdout.
Usage: python3 -I scripts/cissp-bank.py <CISSP repo dir> <course dir>
Deterministic: same inputs, same output.
"""
import json, math, re, sys, os

SRC, COURSE = sys.argv[1], sys.argv[2]
qa = open(os.path.join(SRC, 'practice-exams/CISSP_QUESTIONS_ANSWERS.md'), encoding='utf-8').read()
ex = open(os.path.join(SRC, 'practice-exams/CISSP_EXPLANATIONS.md'), encoding='utf-8').read()
rulings = json.load(open(os.path.join(COURSE, 'content/src/bank-rulings.json'), encoding='utf-8'))

DOMAINS = {
    '1.0': 'Security and Risk Management', '2.0': 'Asset Security', '3.0': 'Security Architecture and Engineering',
    '4.0': 'Communication and Network Security', '5.0': 'Identity and Access Management (IAM)',
    '6.0': 'Security Assessment and Testing', '7.0': 'Security Operations', '8.0': 'Software Development Security'}
# ISC2 CISSP Official Study Guide 10th ed. chapter -> CISSP domain
CH2D = {1: '1.0', 2: '1.0', 3: '1.0', 4: '1.0', 5: '2.0', 6: '3.0', 7: '3.0', 8: '3.0', 9: '3.0', 10: '3.0',
        11: '4.0', 12: '4.0', 13: '5.0', 14: '5.0', 15: '6.0', 16: '7.0', 17: '7.0', 18: '7.0', 19: '7.0', 20: '8.0', 21: '8.0'}
KEYWORDS = [  # fallback when an explanation names no chapter
    ('8.0', r'\b(SDLC|software|code|coding|API|developer|DevOps|OWASP|injection|XSS|CSRF|buffer overflow|agile|waterfall)\b'),
    ('5.0', r'\b(authenticat|federat|SAML|OAuth|OpenID|Kerberos|RADIUS|TACACS|single sign|SSO|access control|RBAC|biometric|provision|identity)'),
    ('4.0', r'\b(network|firewall|VLAN|VPN|TCP|IPsec|wireless|Wi-Fi|WPA|router|switch|OSI|DNS|protocol|802\.1X)'),
    ('6.0', r'\b(penetration test|vulnerability scan|audit|SOC 2|SOC 1|SOC report|assessment|testing|code review)'),
    ('7.0', r'\b(incident|forensic|evidence|backup|disaster|recovery site|patch|change management|SIEM|log|monitoring)'),
    ('3.0', r'\b(encrypt|crypt|hash|key|certificate|PKI|model|Bell|Biba|TPM|cloud|virtuali|facility|fire|physical)'),
    ('2.0', r'\b(classif|data owner|custodian|retention|sanitiz|remanence|DLP|asset)'),
    ('1.0', r'.'),
]

def clean(s):
    s = s.replace('<!-- Start of picture text -->', '\n').replace('<!-- End of picture text -->', '\n')
    s = re.sub(r'<br\s*/?>', '\n', s)
    s = re.sub(r'!\[\]\([^)]*\)', ' ', s)
    s = re.sub(r'(?m)^\s*(?:#+|-)\s+', '', s)
    s = re.sub(r'\*\*|__', '', s)
    s = re.sub(r'\s+', ' ', s).strip()
    s = re.sub(r'([a-z])- ([a-z])', r'\1-\2', s)   # PDF line-break hyphen splits ("cost- efficiently")
    return s

# ---------- questions ----------
parts = re.split(r'Question #(\d+)', qa)
items = {}
for i in range(1, len(parts), 2):
    n = int(parts[i]); body = parts[i + 1]
    images = re.findall(r'!\[\]\(images/[^/]+/([^)]+)\)', body)
    t = clean(body)
    t = re.sub(r'^Topic \d+\s*', '', t)
    t = re.sub(r'\s*Topic \d+\s*$', '', t)
    m = re.search(r'Correct Answer:\s*([A-F]+)', t)
    key = m.group(1) if m else None
    votes = {}
    if m:
        tail = t[m.end():]
        for L, p in re.findall(r'\b([A-F]{1,3}) \((\d+)%\)', tail.split('Question #')[0]):
            votes[L] = int(p)
        t = t[:m.start()].strip()
    # options: A. ... B. ... sequentially
    pos = []; start = 0
    for L in 'ABCDEF':
        mm = re.search(r'(?:^|\s)' + L + r'\.\s', t[start:])
        if not mm: break
        pos.append((L, start + mm.start())); start = start + mm.end()
    if len(pos) < 2: items[n] = {'bad': 'no options'}; continue
    stem = t[:pos[0][1]].strip()
    opts = []
    for k, (L, p0) in enumerate(pos):
        p1 = pos[k + 1][1] if k + 1 < len(pos) else len(t)
        txt = re.sub(r'^\s*' + L + r'\.\s*', '', t[p0:p1]).strip()
        opts.append([L, txt])
    items[n] = {'stem': stem, 'opts': opts, 'key': key, 'votes': votes, 'images': images}

# ---------- explanations ----------
expl = {}
for m in re.finditer(r'(?ms)^### Q(\d+) — (.*?)\n(.*?)(?=^### Q|^## |\Z)', ex):
    n = int(m.group(1)); head = m.group(2); body = m.group(3)
    km = re.match(r'([A-F])\b', head)
    flag = head.split('⚠', 1)[1].strip() if '⚠' in head else ''
    chs = [int(c) for c in re.findall(r'Ch(?:apter|\.)\s*(\d+)', body)]
    paras = [p.strip() for p in body.strip().split('\n\n') if p.strip()]
    SKIP = ('**Distractors', '*Grounding', '**Grounding', '**Recommendation', '**Why escalated', '**Dispute', '**Why not applied', '**Why the marked')
    keep = [p for p in paras if not p.startswith(SKIP)]
    keep = [re.sub(r'^\*\*(?:Correct[^*]*|As marked[^*]*|Incorrect as marked\.)\*\*\s*', '', p) for p in keep]
    correct = '\n\n'.join(keep)
    dis = ' '.join(re.sub(r'^\*\*Distractors\.\*\*\s*', '', p) for p in paras if p.startswith('**Distractors.**'))
    wrong = {}
    for wm in re.finditer(r'(?:^|(?<=\s))((?:[A-F], )*[A-F](?: and [A-F])?) — (.*?)(?=\s(?:[A-F], )*[A-F](?: and [A-F])? — |\Z)', dis):
        for L in re.findall(r'[A-F]', wm.group(1)):
            wrong[L] = wm.group(2).strip()
    expl[n] = {'key': km.group(1) if km else None, 'flag': flag, 'chapters': chs, 'correct': correct, 'wrong': wrong}

QUOTE = re.compile(r'["\u201c][^"\u201d]{40,}["\u201d]')
def scrub(s):
    """Drop source-book quotations and validation history from learner text (the Study Guide is copyrighted;
    learners do not need the bank's editing history)."""
    out = []
    for para in s.split('\n\n'):
        sents = re.split(r'(?<=[.!?])\s+(?=[A-Z*(])', para)
        keep = []
        for t in sents:
            if QUOTE.search(t) and re.search(r'\b(the guide|guide|Study Guide|defines|records|notes|states|says)\b', t, re.I):
                continue
            if re.search(r'(bank originally|originally marked|corrected from|Validation proposed|the bank marked|as originally keyed)', t, re.I):
                t = re.sub(r'[;,]\s*(?:and )?the bank originally marked this\.?', '.', t)
                if re.search(r'(bank originally|originally marked|corrected from|Validation proposed|the bank marked|as originally keyed)', t, re.I):
                    continue
            t = re.sub(r'\b[Tt]he guide\b', lambda m: ('The' if m.group(0)[0] == 'T' else 'the') + ' Official Study Guide', t)
            keep.append(t)
        if keep: out.append(' '.join(keep))
    return '\n\n'.join(out)

def md_inline(s):
    s = scrub(s)
    paras = [p for p in s.split('\n\n') if p.strip()]
    if len(paras) > 1 or '\n- ' in s or s.startswith('- '):
        return '<br>'.join(md_inline(p) for p in paras) if len(paras) > 1 else '<br>'.join(('• ' + md_inline(l[2:])) if l.startswith('- ') else md_inline(l) for l in s.split('\n') if l.strip())
    s = s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<em>\1</em>', s)
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    s = re.sub(r'\s*\((?:line|lines|source lines?) [\d,–\- ]+\)', '', s)
    s = re.sub(r'\s*\(cf\. Q\d+\)', '', s)
    return s.strip()

def esc(s): return s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def domain_for(n, it, e):
    for c in (e or {}).get('chapters', []):
        if c in CH2D: return CH2D[c]
    text = it['stem'] + ' ' + ' '.join(o[1] for o in it['opts'])
    for d, rx in KEYWORDS:
        if re.search(rx, text, re.I): return d
    return '1.0'

QUAL = re.compile(r'\b(BEST|MOST|FIRST|PRIMARY|LEAST|GREATEST|MAIN)\b')
out_q, out_e, report = [], {}, {'kept': 0, 'retired': [], 'changed': [], 'unparsed': [], 'dupes': [], 'noexpl': [], 'byDomain': {}}
seen = {}
for n in sorted(items):
    it = items[n]; e = expl.get(n); r = rulings.get(str(n))
    if r and r.get('action') == 'retire': report['retired'].append(n); continue
    if 'bad' in it: report['unparsed'].append(n); continue
    letters = [o[0] for o in it['opts']]
    key = (r or {}).get('key') or (e or {}).get('key') or it['key']
    if not key or any(k not in letters for k in key): report['unparsed'].append(n); continue
    sig = re.sub(r'\W+', ' ', it['stem'].lower()).strip() + '|' + '|'.join(sorted(o[1].lower() for o in it['opts']))
    if sig in seen: report['dupes'].append((n, seen[sig])); continue
    seen[sig] = n
    if r and r.get('action') == 'change': report['changed'].append(n)
    d = domain_for(n, it, e)
    # difficulty from the community vote share for the final key (Rasch logit), clipped
    diff = 0.0
    if it['votes']:
        p = sum(v for L, v in it['votes'].items() if set(L) == set(key)) / 100.0
        p = min(max(p, 0.08), 0.92)
        diff = round(max(-2.5, min(2.5, -math.log(p / (1 - p)))), 2)
    stem = it['stem']
    q = {'num': 1000 + n, 'topic': DOMAINS[d], 'q': stem, 'opts': it['opts'], 'ans': key, 'diff': diff}
    if r and r.get('manager'): q['manager'] = r['manager']
    out_q.append(q)
    kt = ' '.join(f'<strong>{L})</strong> <strong>{esc(dict(it["opts"])[L])}</strong>' for L in key)
    if r and r.get('correct'):
        correct = esc(r['correct']); wrong = {L: esc(t) for L, t in (r.get('wrong') or {}).items()}
    else:
        correct = md_inline(e['correct']) if e and e['correct'] else ''
        wrong = {L: md_inline(t) for L, t in (e or {}).get('wrong', {}).items()}
        for L, t in ((r or {}).get('wrongOverride') or {}).items(): wrong[L] = esc(t)
    if not correct: report['noexpl'].append(n)
    wl = [f'<strong>{L})</strong> <em>{esc(dict(it["opts"])[L])}</em> — {wrong[L]}' for L in letters if L not in key and wrong.get(L)]
    out_e[str(1000 + n)] = {'correct': f'{kt} is correct. <br>{correct}', 'wrong': '<br>'.join(wl), 'domain': DOMAINS[d]}
    report['byDomain'][d] = report['byDomain'].get(d, 0) + 1
    report['kept'] += 1

js = ['// GENERATED by scripts/cissp-bank.py from the owner\'s CISSP study repo (provided third-party question set,',
      '// keys validated against the ISC2 CISSP Official Study Guide and public sources; rulings in content/src/bank-rulings.json).',
      '// diff = item difficulty (logit) for the CAT simulation, estimated from the community vote share for the key.',
      '(function(){', 'var Q = [']
js += ['  ' + json.dumps(q, ensure_ascii=False) + ',' for q in out_q]
js[-1] = js[-1].rstrip(',')
js += ['];', 'var E = {']
ek = list(out_e)
js += [f'  {json.dumps(k)}: {json.dumps(out_e[k], ensure_ascii=False)}' + (',' if i < len(ek) - 1 else '') for i, k in enumerate(ek)]
js += ['};',
       'if (typeof QUIZ_BANK !== "undefined") { Q.forEach(function (q) { QUIZ_BANK.push(q); }); }',
       'if (typeof EXPLANATIONS !== "undefined") { Object.keys(E).forEach(function (k) { EXPLANATIONS[k] = E[k]; }); }',
       '})();', '']
open(os.path.join(COURSE, 'content/study-spa/quiz_data_full.js'), 'w', encoding='utf-8').write('\n'.join(js))
print(json.dumps(report))
