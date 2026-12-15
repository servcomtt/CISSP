'use strict';
// CISSP acronyms (hand-written for this course): a = acronym, d = expansion, m = meaning in plain English.
module.exports = [
 {
  "a": "AAA",
  "d": "Authentication, Authorization and Accounting",
  "m": "The three jobs of an access control system: prove who you are, decide what you may do, record what you did."
 },
 {
  "a": "ABAC",
  "d": "Attribute-Based Access Control",
  "m": "Access decisions from attributes of the user, resource, action and environment."
 },
 {
  "a": "ACL",
  "d": "Access Control List",
  "m": "A list on a resource saying which subjects may do what to it."
 },
 {
  "a": "AES",
  "d": "Advanced Encryption Standard",
  "m": "The NIST symmetric block cipher (128-bit blocks; 128, 192 or 256-bit keys)."
 },
 {
  "a": "AH",
  "d": "Authentication Header",
  "m": "IPsec protocol that gives integrity and origin authentication, but no encryption."
 },
 {
  "a": "ALE",
  "d": "Annualized Loss Expectancy",
  "m": "Expected yearly loss from a risk: SLE x ARO."
 },
 {
  "a": "API",
  "d": "Application Programming Interface",
  "m": "A defined way for programs to call each other; must be authenticated, authorized and validated."
 },
 {
  "a": "APT",
  "d": "Advanced Persistent Threat",
  "m": "A skilled, well-funded attacker who stays hidden in a target for a long time."
 },
 {
  "a": "ARO",
  "d": "Annualized Rate of Occurrence",
  "m": "How many times a year a threat is expected to happen."
 },
 {
  "a": "ASLR",
  "d": "Address Space Layout Randomization",
  "m": "Randomizes memory locations so memory-corruption exploits are harder."
 },
 {
  "a": "AUP",
  "d": "Acceptable Use Policy",
  "m": "Rules users agree to for using the organization's systems."
 },
 {
  "a": "BCP",
  "d": "Business Continuity Plan",
  "m": "How the organization keeps critical business functions running during a disruption."
 },
 {
  "a": "BIA",
  "d": "Business Impact Analysis",
  "m": "Identifies critical functions and the impact and time limits of losing them (MTD, RTO, RPO)."
 },
 {
  "a": "BYOD",
  "d": "Bring Your Own Device",
  "m": "Policy for personal devices used for work."
 },
 {
  "a": "CA",
  "d": "Certificate Authority",
  "m": "Trusted party that issues and signs digital certificates in a PKI."
 },
 {
  "a": "CASB",
  "d": "Cloud Access Security Broker",
  "m": "Sits between users and cloud services to enforce security policy (visibility, DLP, access)."
 },
 {
  "a": "CBC",
  "d": "Cipher Block Chaining",
  "m": "Block cipher mode in which each block is XORed with the previous ciphertext block."
 },
 {
  "a": "CC",
  "d": "Common Criteria",
  "m": "International standard (ISO/IEC 15408) for evaluating the security of IT products; results expressed as EALs."
 },
 {
  "a": "CCPA",
  "d": "California Consumer Privacy Act",
  "m": "California privacy law giving consumers rights over their personal information."
 },
 {
  "a": "CDN",
  "d": "Content Delivery Network",
  "m": "Distributed servers that cache content close to users; also absorbs DDoS traffic."
 },
 {
  "a": "CER",
  "d": "Crossover Error Rate",
  "m": "The point where a biometric system's false rejection and false acceptance rates are equal; lower is better."
 },
 {
  "a": "CIA",
  "d": "Confidentiality, Integrity and Availability",
  "m": "The core security triad."
 },
 {
  "a": "CI/CD",
  "d": "Continuous Integration / Continuous Delivery",
  "m": "Automated build, test and release pipeline; a place to add security tests."
 },
 {
  "a": "CIRT",
  "d": "Computer Incident Response Team",
  "m": "The team that handles security incidents (also CSIRT)."
 },
 {
  "a": "CMDB",
  "d": "Configuration Management Database",
  "m": "Record of configuration items and their relationships."
 },
 {
  "a": "CMM",
  "d": "Capability Maturity Model",
  "m": "Five-level model of how mature an organization's processes are."
 },
 {
  "a": "CNAPP",
  "d": "Cloud-Native Application Protection Platform",
  "m": "Combined cloud posture, workload and app protection (named in the 2027 outline)."
 },
 {
  "a": "COBIT",
  "d": "Control Objectives for Information and Related Technology",
  "m": "ISACA framework for IT governance and management."
 },
 {
  "a": "COOP",
  "d": "Continuity of Operations Plan",
  "m": "Plan to keep essential functions going, often at an alternate site."
 },
 {
  "a": "COTS",
  "d": "Commercial Off-The-Shelf",
  "m": "Software bought ready-made from a vendor."
 },
 {
  "a": "CPE",
  "d": "Continuing Professional Education",
  "m": "Credits CISSPs earn to keep the certification (120 per 3-year cycle)."
 },
 {
  "a": "CPTED",
  "d": "Crime Prevention Through Environmental Design",
  "m": "Using building and landscape design to deter crime."
 },
 {
  "a": "CRL",
  "d": "Certificate Revocation List",
  "m": "List of revoked certificates published by a CA."
 },
 {
  "a": "CSRF",
  "d": "Cross-Site Request Forgery",
  "m": "Attack that makes a logged-in user's browser send an unwanted request."
 },
 {
  "a": "CVE",
  "d": "Common Vulnerabilities and Exposures",
  "m": "Public identifiers for known vulnerabilities."
 },
 {
  "a": "CVSS",
  "d": "Common Vulnerability Scoring System",
  "m": "0-10 severity score for vulnerabilities."
 },
 {
  "a": "DAC",
  "d": "Discretionary Access Control",
  "m": "The owner decides who gets access."
 },
 {
  "a": "DAST",
  "d": "Dynamic Application Security Testing",
  "m": "Testing a running application from the outside."
 },
 {
  "a": "DDoS",
  "d": "Distributed Denial of Service",
  "m": "Many systems flood a target to make it unavailable."
 },
 {
  "a": "DES",
  "d": "Data Encryption Standard",
  "m": "Old 56-bit symmetric cipher, no longer secure."
 },
 {
  "a": "DLP",
  "d": "Data Loss Prevention",
  "m": "Tools that detect and block sensitive data leaving where it should stay."
 },
 {
  "a": "DMZ",
  "d": "Demilitarized Zone",
  "m": "Screened subnet for public-facing servers between the internet and the internal network."
 },
 {
  "a": "DNSSEC",
  "d": "Domain Name System Security Extensions",
  "m": "Digitally signs DNS data so answers can be verified."
 },
 {
  "a": "DoS",
  "d": "Denial of Service",
  "m": "Attack that makes a service unavailable."
 },
 {
  "a": "DPO",
  "d": "Data Protection Officer",
  "m": "GDPR role that oversees an organization's data protection."
 },
 {
  "a": "DRM",
  "d": "Digital Rights Management",
  "m": "Controls on how protected content can be used after it is shared."
 },
 {
  "a": "DRP",
  "d": "Disaster Recovery Plan",
  "m": "How IT systems and data are restored after a disaster."
 },
 {
  "a": "EAL",
  "d": "Evaluation Assurance Level",
  "m": "Common Criteria rating (EAL1-EAL7) of how thoroughly a product was evaluated."
 },
 {
  "a": "EAP",
  "d": "Extensible Authentication Protocol",
  "m": "Authentication framework used with 802.1X (EAP-TLS, PEAP)."
 },
 {
  "a": "ECC",
  "d": "Elliptic Curve Cryptography",
  "m": "Asymmetric crypto with strong security from short keys."
 },
 {
  "a": "EDR",
  "d": "Endpoint Detection and Response",
  "m": "Monitors endpoints, detects threats and supports response (named in the 2027 outline)."
 },
 {
  "a": "EF",
  "d": "Exposure Factor",
  "m": "Percentage of an asset's value lost in one incident."
 },
 {
  "a": "EOL",
  "d": "End of Life",
  "m": "Product no longer sold or developed."
 },
 {
  "a": "EOS",
  "d": "End of Support",
  "m": "Vendor no longer issues fixes; a risk to manage or retire."
 },
 {
  "a": "FaaS",
  "d": "Function as a Service",
  "m": "Serverless code run on demand by a cloud provider."
 },
 {
  "a": "FAR",
  "d": "False Acceptance Rate",
  "m": "Biometric Type II error: an impostor is accepted."
 },
 {
  "a": "FedRAMP",
  "d": "Federal Risk and Authorization Management Program",
  "m": "US government program for authorizing cloud services."
 },
 {
  "a": "FIDO",
  "d": "Fast IDentity Online",
  "m": "Alliance and standards for phishing-resistant passwordless authentication (FIDO2, passkeys)."
 },
 {
  "a": "FIM",
  "d": "File Integrity Monitoring",
  "m": "Detects unauthorized changes to files."
 },
 {
  "a": "FRR",
  "d": "False Rejection Rate",
  "m": "Biometric Type I error: a valid user is rejected."
 },
 {
  "a": "GDPR",
  "d": "General Data Protection Regulation",
  "m": "EU privacy law covering personal data of people in the EU."
 },
 {
  "a": "GRC",
  "d": "Governance, Risk and Compliance",
  "m": "Combined management of governance, risk and compliance."
 },
 {
  "a": "HIDS",
  "d": "Host-based Intrusion Detection System",
  "m": "IDS on a single host."
 },
 {
  "a": "HIPAA",
  "d": "Health Insurance Portability and Accountability Act",
  "m": "US law protecting health information."
 },
 {
  "a": "HMAC",
  "d": "Hash-based Message Authentication Code",
  "m": "A hash combined with a secret key, giving integrity and authenticity."
 },
 {
  "a": "HSM",
  "d": "Hardware Security Module",
  "m": "Tamper-resistant device that generates, stores and uses keys."
 },
 {
  "a": "IaaS",
  "d": "Infrastructure as a Service",
  "m": "Cloud model: you manage OS and up; the provider runs the hardware."
 },
 {
  "a": "IAM",
  "d": "Identity and Access Management",
  "m": "Managing identities and what they can access."
 },
 {
  "a": "IAST",
  "d": "Interactive Application Security Testing",
  "m": "Instrumented testing inside a running application."
 },
 {
  "a": "ICS",
  "d": "Industrial Control System",
  "m": "Systems that run physical processes (SCADA, PLCs)."
 },
 {
  "a": "IDaaS",
  "d": "Identity as a Service",
  "m": "Cloud-delivered identity and SSO."
 },
 {
  "a": "IDS",
  "d": "Intrusion Detection System",
  "m": "Detects and alerts on suspicious activity."
 },
 {
  "a": "IdP",
  "d": "Identity Provider",
  "m": "Authenticates users and vouches for them to service providers in federation."
 },
 {
  "a": "IPS",
  "d": "Intrusion Prevention System",
  "m": "Inline system that detects and blocks attacks."
 },
 {
  "a": "IPsec",
  "d": "Internet Protocol Security",
  "m": "Suite that secures IP traffic (AH, ESP, IKE; transport and tunnel modes)."
 },
 {
  "a": "ISO",
  "d": "International Organization for Standardization",
  "m": "Publishes standards such as ISO/IEC 27001 and 27002."
 },
 {
  "a": "IoT",
  "d": "Internet of Things",
  "m": "Network-connected everyday devices, often weakly secured."
 },
 {
  "a": "KDC",
  "d": "Key Distribution Center",
  "m": "Kerberos server holding the authentication service and ticket-granting service."
 },
 {
  "a": "KPI",
  "d": "Key Performance Indicator",
  "m": "Metric of how well a process performs."
 },
 {
  "a": "KRI",
  "d": "Key Risk Indicator",
  "m": "Metric that warns of rising risk."
 },
 {
  "a": "LDAP",
  "d": "Lightweight Directory Access Protocol",
  "m": "Protocol for querying and changing directory services."
 },
 {
  "a": "MAC",
  "d": "Mandatory Access Control",
  "m": "System-enforced access based on labels and clearances. (Also: Media Access Control address; Message Authentication Code.)"
 },
 {
  "a": "MFA",
  "d": "Multifactor Authentication",
  "m": "Two or more factors of different types."
 },
 {
  "a": "MITM",
  "d": "Man-in-the-Middle",
  "m": "Attacker intercepts and possibly alters communication between two parties (also on-path attack)."
 },
 {
  "a": "MOU",
  "d": "Memorandum of Understanding",
  "m": "Non-binding agreement between parties."
 },
 {
  "a": "MTBF",
  "d": "Mean Time Between Failures",
  "m": "Average operating time between failures of a repairable item."
 },
 {
  "a": "MTD",
  "d": "Maximum Tolerable Downtime",
  "m": "Longest a business function can be down before the damage is unacceptable."
 },
 {
  "a": "MTTR",
  "d": "Mean Time To Repair (or Resolve)",
  "m": "Average time to restore a failed item or resolve an incident."
 },
 {
  "a": "NAC",
  "d": "Network Access Control",
  "m": "Checks devices before and while they are on the network."
 },
 {
  "a": "NAT",
  "d": "Network Address Translation",
  "m": "Maps private addresses to public ones."
 },
 {
  "a": "NDA",
  "d": "Non-Disclosure Agreement",
  "m": "Contract to keep information confidential."
 },
 {
  "a": "NIDS",
  "d": "Network-based Intrusion Detection System",
  "m": "IDS that watches network traffic."
 },
 {
  "a": "NIST",
  "d": "National Institute of Standards and Technology",
  "m": "US agency publishing the SP 800 series, CSF and RMF."
 },
 {
  "a": "OAuth",
  "d": "Open Authorization",
  "m": "Framework for delegated authorization using access tokens."
 },
 {
  "a": "OCSP",
  "d": "Online Certificate Status Protocol",
  "m": "Real-time check of whether a certificate is revoked."
 },
 {
  "a": "OIDC",
  "d": "OpenID Connect",
  "m": "Authentication layer on top of OAuth 2.0 (ID tokens)."
 },
 {
  "a": "OSI",
  "d": "Open Systems Interconnection",
  "m": "Seven-layer reference model for networking."
 },
 {
  "a": "OT",
  "d": "Operational Technology",
  "m": "Hardware and software that controls physical processes."
 },
 {
  "a": "OWASP",
  "d": "Open Worldwide Application Security Project",
  "m": "Community publishing the OWASP Top 10, ASVS, SAMM and testing guides."
 },
 {
  "a": "PaaS",
  "d": "Platform as a Service",
  "m": "Cloud model: you manage the app and data; the provider runs the platform."
 },
 {
  "a": "PAM",
  "d": "Privileged Access Management",
  "m": "Controls and monitors privileged accounts."
 },
 {
  "a": "PASTA",
  "d": "Process for Attack Simulation and Threat Analysis",
  "m": "Seven-stage, risk-centric threat modeling method."
 },
 {
  "a": "PCI DSS",
  "d": "Payment Card Industry Data Security Standard",
  "m": "Contractual standard for organizations that handle card data."
 },
 {
  "a": "PFS",
  "d": "Perfect Forward Secrecy",
  "m": "Session keys stay safe even if the long-term key is later compromised."
 },
 {
  "a": "PHI",
  "d": "Protected Health Information",
  "m": "Health data protected under HIPAA."
 },
 {
  "a": "PII",
  "d": "Personally Identifiable Information",
  "m": "Data that identifies a person."
 },
 {
  "a": "PKI",
  "d": "Public Key Infrastructure",
  "m": "CAs, certificates, policies and processes that bind public keys to identities."
 },
 {
  "a": "PQC",
  "d": "Post-Quantum Cryptography",
  "m": "Algorithms designed to resist quantum computers (e.g. NIST ML-KEM, ML-DSA)."
 },
 {
  "a": "QoS",
  "d": "Quality of Service",
  "m": "Prioritizing traffic to meet performance needs."
 },
 {
  "a": "RADIUS",
  "d": "Remote Authentication Dial-In User Service",
  "m": "Centralized AAA protocol, commonly for network access."
 },
 {
  "a": "RAdAC",
  "d": "Risk-Adaptable Access Control",
  "m": "Access decisions that weigh real-time risk against operational need (2027 outline)."
 },
 {
  "a": "RACI",
  "d": "Responsible, Accountable, Consulted, Informed",
  "m": "Matrix that assigns roles for tasks."
 },
 {
  "a": "RASP",
  "d": "Runtime Application Self-Protection",
  "m": "Protection built into the running application that blocks attacks."
 },
 {
  "a": "RBAC",
  "d": "Role-Based Access Control",
  "m": "Permissions assigned to roles, users assigned to roles."
 },
 {
  "a": "RMF",
  "d": "Risk Management Framework",
  "m": "NIST SP 800-37 process: prepare, categorize, select, implement, assess, authorize, monitor."
 },
 {
  "a": "RPO",
  "d": "Recovery Point Objective",
  "m": "Maximum acceptable data loss, measured in time."
 },
 {
  "a": "RTO",
  "d": "Recovery Time Objective",
  "m": "Target time to restore a function after disruption; must be less than MTD."
 },
 {
  "a": "SaaS",
  "d": "Software as a Service",
  "m": "Cloud model: the provider runs the whole application."
 },
 {
  "a": "SABSA",
  "d": "Sherwood Applied Business Security Architecture",
  "m": "Business-driven security architecture framework."
 },
 {
  "a": "SAML",
  "d": "Security Assertion Markup Language",
  "m": "XML standard for exchanging authentication and authorization assertions in federation."
 },
 {
  "a": "SAMM",
  "d": "Software Assurance Maturity Model",
  "m": "OWASP model for software security maturity."
 },
 {
  "a": "SAST",
  "d": "Static Application Security Testing",
  "m": "Analyzing source or binary code without running it."
 },
 {
  "a": "SBOM",
  "d": "Software Bill of Materials",
  "m": "Inventory of the components in a piece of software."
 },
 {
  "a": "SCA",
  "d": "Software Composition Analysis",
  "m": "Finds open-source components and their known vulnerabilities and licences."
 },
 {
  "a": "SCADA",
  "d": "Supervisory Control and Data Acquisition",
  "m": "ICS that monitors and controls distributed industrial equipment."
 },
 {
  "a": "SCRM",
  "d": "Supply Chain Risk Management",
  "m": "Managing risk from suppliers and their products and services."
 },
 {
  "a": "SDLC",
  "d": "Software (or System) Development Life Cycle",
  "m": "Phases of building and running software or systems."
 },
 {
  "a": "SDN",
  "d": "Software-Defined Networking",
  "m": "Separates the control plane from the data plane, managed in software."
 },
 {
  "a": "SD-WAN",
  "d": "Software-Defined Wide Area Network",
  "m": "Software-managed WAN over several link types."
 },
 {
  "a": "SIEM",
  "d": "Security Information and Event Management",
  "m": "Collects, correlates and alerts on logs from many sources."
 },
 {
  "a": "SLA",
  "d": "Service Level Agreement",
  "m": "Contracted service levels and penalties."
 },
 {
  "a": "SLE",
  "d": "Single Loss Expectancy",
  "m": "Loss from one occurrence: asset value x exposure factor."
 },
 {
  "a": "SOAR",
  "d": "Security Orchestration, Automation and Response",
  "m": "Automates and coordinates response playbooks (2027 outline)."
 },
 {
  "a": "SOC",
  "d": "Security Operations Center / System and Organization Controls",
  "m": "A monitoring team; or the AICPA SOC 1, 2, 3 audit reports."
 },
 {
  "a": "SoD",
  "d": "Separation (Segregation) of Duties",
  "m": "No one person controls a whole critical task."
 },
 {
  "a": "SPOF",
  "d": "Single Point of Failure",
  "m": "A component whose failure stops the whole system."
 },
 {
  "a": "SSDF",
  "d": "Secure Software Development Framework",
  "m": "NIST SP 800-218 secure development practices (2027 outline)."
 },
 {
  "a": "SSO",
  "d": "Single Sign-On",
  "m": "One authentication gives access to many systems."
 },
 {
  "a": "STRIDE",
  "d": "Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege",
  "m": "Microsoft threat categories for threat modeling."
 },
 {
  "a": "TACACS+",
  "d": "Terminal Access Controller Access-Control System Plus",
  "m": "Cisco AAA protocol over TCP that encrypts the whole payload and separates AAA functions."
 },
 {
  "a": "TCB",
  "d": "Trusted Computing Base",
  "m": "All the protection mechanisms that enforce a system's security policy."
 },
 {
  "a": "TLS",
  "d": "Transport Layer Security",
  "m": "Protocol that encrypts and authenticates network sessions."
 },
 {
  "a": "TOCTOU",
  "d": "Time Of Check to Time Of Use",
  "m": "Race condition when something changes between checking and using it."
 },
 {
  "a": "TPM",
  "d": "Trusted Platform Module",
  "m": "Chip that stores keys and measures boot integrity."
 },
 {
  "a": "UEBA",
  "d": "User and Entity Behavior Analytics",
  "m": "Spots anomalies against normal behavior baselines."
 },
 {
  "a": "VLAN",
  "d": "Virtual Local Area Network",
  "m": "Logical segmentation of a switched network."
 },
 {
  "a": "VPN",
  "d": "Virtual Private Network",
  "m": "Encrypted tunnel over an untrusted network."
 },
 {
  "a": "WAF",
  "d": "Web Application Firewall",
  "m": "Filters HTTP traffic to protect web applications."
 },
 {
  "a": "WPA3",
  "d": "Wi-Fi Protected Access 3",
  "m": "Current Wi-Fi security standard (SAE replaces the WPA2 PSK handshake)."
 },
 {
  "a": "XDR",
  "d": "Extended Detection and Response",
  "m": "Detection and response across endpoints, network, cloud and identity (2027 outline)."
 },
 {
  "a": "XSS",
  "d": "Cross-Site Scripting",
  "m": "Injected script runs in other users' browsers."
 }
];
