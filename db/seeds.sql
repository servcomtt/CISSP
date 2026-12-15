-- =============================================================
-- Study Buddy — Seed Data
-- Works with both PostgreSQL and SQLite.
-- Run AFTER schema creation.
--
-- Provides:
--   • 1 admin user     (admin@studybuddy.local / password)
--   • 1 demo student   (student@studybuddy.local / password)
--   • 1 course         from course.config.js (content block below is generated)
--   • 1 module per chapter, 1 lab record per lab activity (generated)
--   • 2 enrollments    both demo users enrolled in the course
--   • 2 entitlements   student gets access to all labs
--
-- IMPORTANT: Replace password hashes before production use.
-- Hashes below are bcrypt rounds=10 of "password" (the well-known
-- sample hash; it is NOT "changeme123"). server.js refuses to start in production
-- while these accounts exist.
-- Generate fresh hashes:  node -e "require('bcryptjs').hash('yourpassword',10).then(console.log)"
-- =============================================================


-- =============================================================
-- USERS
-- =============================================================

INSERT INTO users (id, email, display_name, password_hash, role, is_active, settings_json)
VALUES
  (
    'u-admin-0000-0000-000000000001',
    'admin@studybuddy.local',
    'Study Buddy Admin',
    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- password
    'admin',
    1,
    '{}'
  ),
  (
    'u-demo-0000-0000-000000000002',
    'student@studybuddy.local',
    'Demo Student',
    '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', -- password
    'student',
    1,
    '{"fontSize":"15","fontFamily":"system","lineHeight":"1.6","theme":"default","reduceMotion":"0","boldText":"0","underlineLinks":"0"}'
  );


-- =============================================================
-- COURSES
-- =============================================================

-- @@BEGIN content@@
INSERT INTO courses (id, slug, exam_code, title, description, vendor, version, chapter_count, passing_score, is_active)
VALUES (
  'c-cissp-0000-000000000001',
  'cissp',
  'CISSP',
  'ISC2 CISSP',
  'Study app for the ISC2 CISSP exam: original lessons for all 8 domains and 62 objectives, a computerized adaptive (CAT) exam simulation, the April 2027 outline changes and a certification journey planner.',
  'ISC2',
  'V1',
  8,
  70.00,
  1
);

INSERT INTO modules (id, course_id, slug, title, sort_order, topic_count, flashcard_count, quiz_question_count, is_active)
VALUES
  ('m-ch1-0000-0000-000000000001', 'c-cissp-0000-000000000001', 'ch1', 'Security and Risk Management', 1, 15, 38, 12, 1),
  ('m-ch2-0000-0000-000000000002', 'c-cissp-0000-000000000001', 'ch2', 'Asset Security', 2, 10, 34, 12, 1),
  ('m-ch3-0000-0000-000000000003', 'c-cissp-0000-000000000001', 'ch3', 'Security Architecture and Engineering', 3, 14, 38, 12, 1),
  ('m-ch4-0000-0000-000000000004', 'c-cissp-0000-000000000001', 'ch4', 'Communication and Network Security', 4, 9, 31, 12, 1),
  ('m-ch5-0000-0000-000000000005', 'c-cissp-0000-000000000001', 'ch5', 'Identity and Access Management (IAM)', 5, 12, 39, 12, 1),
  ('m-ch6-0000-0000-000000000006', 'c-cissp-0000-000000000001', 'ch6', 'Security Assessment and Testing', 6, 9, 38, 12, 1),
  ('m-ch7-0000-0000-000000000007', 'c-cissp-0000-000000000001', 'ch7', 'Security Operations', 7, 20, 40, 12, 1),
  ('m-ch8-0000-0000-000000000008', 'c-cissp-0000-000000000001', 'ch8', 'Software Development Security', 8, 11, 36, 12, 1);

INSERT INTO labs (id, module_id, activity_id, title, lab_type, instructions, max_score, passing_score, sort_order, is_active)
VALUES
  ('l-ch1-01', 'm-ch1-0000-0000-000000000001', 'ch1-lab-cp-steps', 'Order the NIST Contingency Planning Steps', 'click-order', 'Put the seven contingency planning steps from NIST SP 800-34 in order, first to last.', 100, 70, 1, 1),
  ('l-ch1-02', 'm-ch1-0000-0000-000000000001', 'ch1-lab-stride', 'Match STRIDE Threats to the Property They Violate', 'click-match', 'Click a threat, then click the security property it attacks.', 100, 70, 2, 1),
  ('l-ch1-03', 'm-ch1-0000-0000-000000000001', 'ch1-lab-control-types', 'Match the Control to its Function', 'click-match', 'Click a control, then click its main function.', 100, 70, 3, 1),
  ('l-ch2-01', 'm-ch2-0000-0000-000000000002', 'ch2-lab-data-roles', 'Match the Task to the Data Role', 'click-match', 'Click a task, then click the data role responsible for it.', 100, 70, 1, 1),
  ('l-ch2-02', 'm-ch2-0000-0000-000000000002', 'ch2-lab-sanitize', 'Match the Technique to the NIST SP 800-88 Method', 'click-match', 'Click a sanitization technique, then click the method it belongs to.', 100, 70, 2, 1),
  ('l-ch2-03', 'm-ch2-0000-0000-000000000002', 'ch2-lab-lifecycle', 'Order the Data Lifecycle', 'click-order', 'Put the data lifecycle stages in order, first to last.', 100, 70, 3, 1),
  ('l-ch3-01', 'm-ch3-0000-0000-000000000003', 'ch3-lab-models', 'Match the Rule to the Security Model', 'click-match', 'Click a rule, then click the security model that it belongs to.', 100, 70, 1, 1),
  ('l-ch3-02', 'm-ch3-0000-0000-000000000003', 'ch3-lab-fire', 'Match the Fire to its Class', 'click-match', 'Click a fire, then click its US fire class.', 100, 70, 2, 1),
  ('l-ch3-03', 'm-ch3-0000-0000-000000000003', 'ch3-lab-lifecycle', 'Order the Information System Lifecycle', 'click-order', 'Put the lifecycle stages in order from first to last.', 100, 70, 3, 1),
  ('l-ch4-01', 'm-ch4-0000-0000-000000000004', 'ch4-lab-osi', 'Match the Item to its OSI Layer', 'click-match', 'Click an item, then click the OSI layer where it mainly operates.', 100, 70, 1, 1),
  ('l-ch4-02', 'm-ch4-0000-0000-000000000004', 'ch4-lab-segmentation', 'Classify the Segmentation Technique', 'click-match', 'Click a technique, then click the kind of segmentation it is.', 100, 70, 2, 1),
  ('l-ch4-03', 'm-ch4-0000-0000-000000000004', 'ch4-lab-8021x', 'Order the 802.1X Authentication Flow', 'click-order', 'Put the steps of an 802.1X (WPA3-Enterprise) connection in order.', 100, 70, 3, 1),
  ('l-ch5-01', 'm-ch5-0000-0000-000000000005', 'ch5-lab-authz-models', 'Match the Scenario to the Authorization Model', 'click-match', 'Click a scenario, then click the access control model it describes.', 100, 70, 1, 1),
  ('l-ch5-02', 'm-ch5-0000-0000-000000000005', 'ch5-lab-factors', 'Classify the Authentication Factor', 'click-match', 'Click an authenticator, then click its factor type.', 100, 70, 2, 1),
  ('l-ch5-03', 'm-ch5-0000-0000-000000000005', 'ch5-lab-kerberos', 'Order the Kerberos Authentication Flow', 'click-order', 'Put the steps of a Kerberos logon and service access in order.', 100, 70, 3, 1),
  ('l-ch6-01', 'm-ch6-0000-0000-000000000006', 'ch6-lab-pentest', 'Order the Penetration Test', 'click-order', 'Put the activities of an authorized penetration test in order, following the NIST SP 800-115 phases.', 100, 70, 1, 1),
  ('l-ch6-02', 'm-ch6-0000-0000-000000000006', 'ch6-lab-soc', 'Match the Need to the SOC Report', 'click-match', 'Click a need, then click the report that best meets it.', 100, 70, 2, 1),
  ('l-ch6-03', 'm-ch6-0000-0000-000000000006', 'ch6-lab-techniques', 'Match the Activity to the Testing Technique', 'click-match', 'Click an activity, then click the technique it describes.', 100, 70, 3, 1),
  ('l-ch7-01', 'm-ch7-0000-0000-000000000007', 'ch7-lab-incident-steps', 'Order the Incident Management Steps', 'click-order', 'Put the incident management steps from the CISSP outline in order, starting after preparation.', 100, 70, 1, 1),
  ('l-ch7-02', 'm-ch7-0000-0000-000000000007', 'ch7-lab-dr-tests', 'Order the DR Tests by Disruption', 'click-order', 'Order the disaster recovery test types from least to most disruptive to normal operations.', 100, 70, 2, 1),
  ('l-ch7-03', 'm-ch7-0000-0000-000000000007', 'ch7-lab-control-types', 'Match the Tool to What It Does', 'click-match', 'Click a card, then click the job it mainly does.', 100, 70, 3, 1),
  ('l-ch8-01', 'm-ch8-0000-0000-000000000008', 'ch8-lab-testing', 'Match the Description to the Testing Type', 'click-match', 'Click a description, then click the application security testing type it describes.', 100, 70, 1, 1),
  ('l-ch8-02', 'm-ch8-0000-0000-000000000008', 'ch8-lab-cmm', 'Order the CMM Maturity Levels', 'click-order', 'Put the Capability Maturity Model levels in order, from lowest to highest.', 100, 70, 2, 1),
  ('l-ch8-03', 'm-ch8-0000-0000-000000000008', 'ch8-lab-shared-resp', 'Who Patches It? Cloud Shared Responsibility', 'click-match', 'Click a responsibility, then click who normally owns it.', 100, 70, 3, 1);

INSERT INTO course_enrollments (id, user_id, course_id, enrolled_by, is_active)
VALUES
  ('e-admin-sx-0000000000001', 'u-admin-0000-0000-000000000001', 'c-cissp-0000-000000000001', 'u-admin-0000-0000-000000000001', 1),
  ('e-demo-sx-00000000000001', 'u-demo-0000-0000-000000000002',  'c-cissp-0000-000000000001', 'u-admin-0000-0000-000000000001', 1);

INSERT INTO user_lab_entitlements (id, user_id, lab_id, granted_by)
SELECT 'ent-demo-' || l.id, 'u-demo-0000-0000-000000000002', l.id, 'u-admin-0000-0000-000000000001'
FROM labs l
WHERE l.module_id IN ('m-ch1-0000-0000-000000000001', 'm-ch2-0000-0000-000000000002', 'm-ch3-0000-0000-000000000003', 'm-ch4-0000-0000-000000000004', 'm-ch5-0000-0000-000000000005', 'm-ch6-0000-0000-000000000006', 'm-ch7-0000-0000-000000000007', 'm-ch8-0000-0000-000000000008');
-- @@END content@@
