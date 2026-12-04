import type { Article } from "./types";
export const article: Article = {
slug:"pqc-migration-readiness-tool",title:"Assessing Enterprise Quantum Readiness: Inside the Open-Source PQC Migration Readiness Tool",
description:"A transparent look at readiness questionnaires, cryptographic inventory, ownership gaps, evidence boundaries, and the limits of self-assessment tools.",
category:"Lab Tools",readingTime:"8 min",evidence:["[Illustrative]","[Measured]"],
summary:"A readiness score is a triage aid, not proof of migration. The useful output is a traceable inventory of systems, owners, unknowns, dependencies, and next actions.",
sections:[
{heading:"Readiness is a system property",paragraphs:[
"An enterprise cannot become post-quantum ready by changing one TLS setting. Cryptography is distributed across public endpoints, internal service meshes, identity systems, code-signing pipelines, HSMs, mobile applications, firmware, backups, databases, and third-party services. Each dependency has a different owner, lifecycle, and compatibility constraint. A readiness assessment must help teams discover that system rather than produce a single reassuring score.",
"A self-assessment tool can provide a consistent starting point. It can ask about cryptographic ownership, protocol exposure, data retention, certificate dependencies, vendor roadmaps, software inventory, and change-control maturity. But questionnaire answers are declarations, not observations. A team selecting 'hybrid enabled' has not proved that the server selected a hybrid group on live connections.",
"Capability ≠ Config ≠ Selected Group remains central to Track A. Track B has a parallel evidence problem: an organization may own ML-DSA-capable software without having migrated certificate issuance, trust stores, or relying-party validation."
]},
{heading:"What a useful assessment records",paragraphs:[
"A useful record starts with an asset identifier and owner, then captures system function, environment, external exposure, protocol, cryptographic dependency, data confidentiality lifetime, certificate role, key custody, vendor dependency, and migration constraints. Each field should include source, last verified date, and confidence. Unknown is a valid value and should remain visible.",
"Prioritization should combine exposure, data lifetime, business criticality, feasibility, and dependency centrality. A public endpoint holding long-lived sensitive data may deserve earlier Track A work. A root CA or signing service may be a Track B priority even if it is not Internet-facing. A generic score that treats these systems as equivalent is misleading.",
"Assessment output should separate observed facts, owner-provided answers, specification-derived requirements, and recommendations. Include unanswered questions and excluded systems in the report so the coverage boundary is visible."
]},
{heading:"Tool workflow and evidence boundary",paragraphs:[
"[Illustrative] A readiness tool may guide a user through questions, create an initial asset inventory, identify missing owners, and generate a prioritized action plan. It should not imply that it has scanned the network unless it actually performed authenticated discovery and recorded the scope.",
"An open-source readiness workflow can be inspected and extended by engineering teams. The site's tool information page describes the intended capabilities and limitations at /tools. Treat outputs as structured planning artifacts that require owner validation and technical verification.",
"Example CLI evidence collection for a controlled TLS endpoint:"
],code:"openssl s_client -connect service.example:443 -servername service.example -tls1_3 -brief\ntshark -r approved-capture.pcapng -Y 'tls.handshake.type == 2' -V"},
{heading:"Connect the assessment to reproducible tests",paragraphs:[
"A questionnaire should create testable hypotheses. If an owner reports X25519MLKEM768 support, create a validation task that captures a representative ClientHello and ServerHello. If the inventory lists a certificate authority, request certificate profiles, chain samples, key types, signing algorithms, trust-store coverage, and renewal procedures. If a system uses a third-party API, record the provider evidence and contractual dependency rather than assuming a roadmap equals deployment.",
"[Measured] A live TLS test can establish a selected group for the captured connection. It cannot prove every endpoint, region, client type, or future connection follows the same path. Sampling and coverage must be stated. Certificate DER inspection can measure a supplied chain but cannot prove every relying party trusts it.",
"An assessment tool should generate follow-up work items with owners and due dates. It should not label an organization PQC-ready merely because all questionnaire fields are complete."
]},
{heading:"Track A and Track B are independent workstreams",paragraphs:[
"Track A covers key agreement: TLS hybrid groups, client and server compatibility, negotiation, fallback, wire-size effects, and performance. Track B covers public-key infrastructure: certificate profiles, signature algorithms, trust anchors, chain construction, revocation, firmware validation, and relying-party support. Both tracks share inventory and governance, but their technical rollout clocks differ.",
"Model dependencies explicitly. For example, an edge gateway may complete Track A while the internal CA still issues classical certificates. A new signature algorithm may be available in the CA but not in a legacy client trust stack. Migration plans should identify the dependency owner and the evidence needed to close each item.",
"See /pqc-migration for the broader system map, /projects for lab implementation notes, and /work for architecture focus areas."
]},
{heading:"How to read the resulting score",paragraphs:[
"A score summarizes answers under a defined rubric. It does not measure cryptographic negotiation, certificate compatibility, or network coverage unless those tests were actually performed. Preserve the rubric version, question responses, weighting, unanswered fields, and evidence links so the result can be reproduced.",
"Use the report to decide what to investigate next: endpoints with unknown TLS termination, signing services without owners, certificates with unknown issuers, vendors with no documented support, or applications with long data-retention requirements. A useful tool reduces ambiguity; it does not conceal it.",
"A label is not a measurement. The readiness tool is strongest when it makes unknowns actionable and connects them to repeatable technical tests."
]}
]};