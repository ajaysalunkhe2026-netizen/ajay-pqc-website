import type { Article } from "./types";
export const article: Article = {
slug:"fips-204-ml-dsa-pki-migration",title:"Navigating FIPS 204 (ML-DSA) in Enterprise PKI: Root Trust Stores, Certificate Bloat, and Relying Parties",
description:"A Track B engineering guide to ML-DSA certificate migration, CA profiles, trust-store distribution, chain size, HSM support, and relying-party compatibility.",
category:"PKI & Signatures",readingTime:"9 min",evidence:["[Specification-Derived]","[Measured]"],
summary:"ML-DSA support in a CA is only one dependency. Enterprise migration must test certificate profiles, trust anchors, chain construction, hardware, and every relying party.",
sections:[
{heading:"A signature algorithm migration is a trust migration",paragraphs:[
"NIST FIPS 204 standardizes ML-DSA, a post-quantum digital-signature standard. Enterprise adoption affects more than the component that creates signatures. Certificate authorities must issue appropriate certificates; relying parties must parse and validate them; trust stores must distribute the right roots; HSMs and key-management systems must protect private keys; and applications must handle larger public keys and signatures.",
"An organization can have an ML-DSA-capable CA while most clients remain unable to build or validate the resulting chain. A root certificate may be technically valid but absent from a managed endpoint trust store. An intermediate may be issued under a profile unsupported by a legacy path builder. A signature can verify in a lab utility but fail in a browser, embedded device, Java runtime, inspection appliance, or firmware validator.",
"This is Track B. It must be planned separately from Track A hybrid key agreement. A service may successfully negotiate X25519MLKEM768 and still present classical certificates. Conversely, a new certificate signature does not prove hybrid TLS key exchange."
]},
{heading:"Map the complete PKI lifecycle",paragraphs:[
"Inventory root and intermediate CAs, issuance profiles, certificate templates, key ceremonies, HSM models and firmware, enrollment protocols, renewal automation, revocation distribution, OCSP responders, CRLs, trust-store update channels, and relying-party software. Include private PKI and non-browser systems such as code signing, device identity, firmware validation, document signing, and service-to-service mTLS.",
"Record owners and lifecycle. Which team controls the root? Who can approve a profile change? Which clients receive trust updates, and how quickly? Can an old client be upgraded? Is there an offline device that will validate a signature years after issuance? Does a backup or archive depend on historical signature verification?",
"Unknowns should remain explicit. A CA inventory without relying-party coverage is incomplete. A certificate scanner cannot establish whether every device trusts the root."
]},
{heading:"Measure certificate and signature expansion",paragraphs:[
"[Specification-Derived] ML-DSA parameter sets have public-key and signature sizes defined by FIPS 204. The resulting certificate size depends on encoding, subject and issuer fields, extensions, public key, signature algorithm identifiers, and the signature value. Do not report a primitive signature size as the DER size of a complete certificate.",
"[Measured] Export real leaf and intermediate certificates in DER form and record each byte length. Measure complete chain length and the size of handshake Certificate messages in the protocol where they are used. Include extensions, alternate names, policy OIDs, and chain depth. Keep the exact certificate profile and issuer identified.",
"Large certificates may affect TLS handshake bytes, storage, transmission, inspection devices, firmware formats, and constrained relying parties. Measure the complete path instead of assuming that all systems tolerate a larger chain."
]},
{heading:"Test trust stores and relying parties",paragraphs:[
"Create a compatibility matrix across operating systems, browsers, Java and .NET runtimes, mobile platforms, network appliances, HSM integrations, firmware validators, and business applications. For each, test parsing, path building, signature verification, trust-anchor distribution, revocation, renewal, and failure reporting.",
"Test both new chains and mixed transitional chains where the policy permits them. Distinguish certificate signature algorithms from subject public-key algorithms and from TLS key-exchange groups. These fields answer different questions and can be migrated on different schedules.",
"[Illustrative] Inspect a supplied certificate and export its DER encoding:"
],code:"openssl x509 -in certificate.pem -noout -text\nopenssl x509 -in certificate.pem -outform DER -out certificate.der\nwc -c certificate.der"},
{heading:"HSM, CA, and operational constraints",paragraphs:[
"Confirm that the HSM firmware, PKCS interfaces, CA software, key ceremony procedures, backup and recovery systems, and audit tooling support the required algorithm and key sizes. Verify whether signing is performed in the intended hardware boundary or has silently moved to software. A product roadmap or algorithm menu is not evidence of operational support.",
"Update certificate profiles, issuance policy, key rollover, renewal automation, monitoring, and incident response. Define how an algorithm is retired for new issuance while preserving an approved method for verifying retained historical signatures. Avoid a cutover that strands devices or documents with no supported verification path.",
"Make ownership explicit across security architecture, PKI operations, endpoint management, application teams, procurement, and third-party vendors. A relying-party failure is often outside the CA team's control."
]},
{heading:"Keep Track A separate and coordinate releases",paragraphs:[
"Track A covers TLS key agreement and hybrid group selection. Verify it from ServerHello evidence, not from a library flag. Track B covers certificate and signature migration. Give each track separate milestones, compatibility gates, owners, and evidence. They should share an asset inventory but not a single completion metric.",
"See /pqc-migration for the two-track system map, /projects for algorithm-retirement lab work, /work for architecture scope, and /tools for readiness assessment."
]},
{heading:"Audit-ready evidence",paragraphs:[
"[Measured] Preserve certificate samples, DER sizes, chain-validation results, HSM test outputs, trust-store coverage, and relying-party test results with versions and timestamps. [Specification-Derived] Cite FIPS 204 for algorithm properties. [Illustrative] Clearly mark example profiles and sample commands.",
"An audit record should show which populations were tested, which were excluded, what failed, and who owns remediation. Do not call a PKI post-quantum migrated because one test certificate was created successfully. Capability ≠ Config ≠ Selected Group applies to TLS; for PKI, capability, issuance configuration, and relying-party acceptance are likewise distinct. A label is not a measurement."
]}
]};