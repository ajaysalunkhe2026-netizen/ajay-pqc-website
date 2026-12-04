import type { Article } from "./types";
export const article: Article = {
slug:"cryptographic-algorithm-retirement-policy",title:"How to Design a Machine-Readable Cryptographic Algorithm Retirement Policy (With JSON Schema)",
description:"A practical default-deny model for algorithm retirement, approvals, validity windows, policy validation, audit events, and controlled cryptographic execution.",
category:"PKI & Signatures",readingTime:"9 min",evidence:["[Illustrative]","[Specification-Derived]"],
summary:"Algorithm retirement needs enforceable policy, ownership, and audit records—not a spreadsheet or an undocumented switch. Model lifecycle state and default-deny behavior explicitly.",
sections:[
{heading:"Retirement is a control plane, not a calendar reminder",paragraphs:[
"Cryptographic migration programmes often focus on selecting a replacement algorithm. The harder governance problem is controlling the old one. An algorithm may remain available in libraries, certificates, HSMs, firmware, backup formats, and application code long after a policy says it should be retired. A retirement policy therefore needs to connect an approved decision to the execution path and preserve evidence of the decision.",
"A useful policy is machine-readable, versioned, reviewable, and enforceable at defined boundaries. It should identify the algorithm or parameter set, permitted use cases, status, effective dates, exception owner, expiry, and enforcement action. It should also distinguish an algorithm that is prohibited for new operations from one that remains necessary to verify historical signatures or decrypt legacy data. Those are different risk decisions.",
"Do not confuse algorithm availability with authorization. A cryptographic provider may still expose an algorithm after an organization has withdrawn approval. The policy engine must decide whether a requested operation is permitted before it reaches the signing, key-establishment, or verification primitive."
]},
{heading:"Design a small, explicit policy model",paragraphs:[
"[Illustrative] A compact policy can use a schema version, policy identifier, issue date, default action, and explicit algorithm entries. Each entry should carry a stable identifier, family, allowed operations, lifecycle state, effective date, and accountable owner. Exceptions should be narrow, time-bounded, and linked to a ticket or risk acceptance record.",
"Example JSON:"
],code:JSON.stringify({schema_version:"1.0",policy_id:"crypto-lifecycle-2026-01",default_action:"DENY",algorithms:[{id:"ML-DSA-65",family:"ML-DSA",operations:["sign","verify"],status:"approved",effective_from:"2026-01-01",owner:"pki-platform"},{id:"RSA-2048",family:"RSA",operations:["verify"],status:"legacy_verify_only",effective_from:"2026-01-01",owner:"trust-services"}]},null,2)},
{heading:"Validate structure before evaluating policy",paragraphs:[
"JSON Schema should validate shape and types: required fields, enumerated lifecycle states, date formats, unique algorithm identifiers, and allowed operation names. Schema validation alone cannot express every business rule. A second semantic validation stage should reject overlapping entries, invalid date ranges, missing owners, expired exceptions, and policies that accidentally allow an unlisted algorithm.",
"Use default DENY for operations not explicitly approved. Avoid permissive defaults such as allow-if-not-retired. New algorithms should not become approved merely because a developer adds them to a crypto library. Require an explicit approval record and a tested deployment boundary.",
"Example validation workflow:"
],code:"python -m jsonschema --instance policy.json schema/crypto-policy.schema.json\npython -m crypto_policy validate policy.json\npython -m crypto_policy evaluate --algorithm ML-DSA-65 --operation sign"},
{heading:"Bind policy decisions to real operations",paragraphs:[
"A policy engine only governs the operations routed through it. A Python wrapper around OpenSSL does not globally disable algorithms in OpenSSL, in other processes, or inside an HSM. State the enforcement boundary precisely. For stronger controls, integrate policy with application libraries, HSM authorization, certificate issuance profiles, CI checks, and runtime telemetry.",
"Record both the requested operation and the actual result. An allow decision followed by a failed HSM call is not a successful signature. A denied operation should not reach the primitive. Tests should verify that retired algorithms are rejected before execution, unapproved algorithms are denied, approved algorithms reach the intended backend, and exceptions expire as expected.",
"Audit events should include policy version and digest, request identity, algorithm, operation, resource, decision, reason code, timestamp, exception reference, and execution outcome. Avoid logging private keys, secret material, or sensitive message content."
]},
{heading:"Separate Track A from Track B",paragraphs:[
"Track A concerns key agreement and TLS group policy. Its retirement controls may apply to classical key-exchange groups, hybrid group identifiers, and fallback behavior. Track B concerns certificate issuance, signature algorithms, trust anchors, validation, and relying parties. An algorithm can be retired for new certificate issuance while still permitted for verification of an existing chain during a transition window.",
"Define separate effective dates, service owners, compatibility tests, and rollback criteria for both tracks. A single enterprise-wide PQC completion date hides dependencies. See /pqc-migration, /projects, /work, and /tools for related architecture and assessment material."
]},
{heading:"Evidence, testing, and policy operations",paragraphs:[
"[Measured] Report policy test results from a named commit, runtime version, test command, and captured output. [Specification-Derived] Document algorithm properties and protocol constraints from the relevant standards. [Illustrative] Mark sample policies and schemas as templates until they are validated against a real organization.",
"Test policy tampering, stale cache behavior, clock skew, missing owner metadata, unknown algorithm identifiers, expired exceptions, duplicate entries, and backend bypass attempts. Make policy distribution observable: which version reached each service, when it was loaded, and whether a stale service failed closed or continued under an approved grace rule.",
"The policy should be reviewed as operational code. Assign an owner, a review cadence, a change process, an emergency revocation path, and a way to prove enforcement. A label is not a measurement; an algorithm marked retired in a file is not retired in production until the execution paths are governed and tested."
]}
]};