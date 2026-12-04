import type { Article } from "./types";
export const article: Article = {
slug:"post-quantum-cryptography-inventory-gaps",title:"Why Automated Scanners Miss 40% of Your Crypto: Closing PQC Inventory Gaps with Owner Accountability",
description:"Why cryptographic discovery is incomplete without ownership, scope, runtime evidence, third-party dependencies, and explicit unknowns in PQC migration inventories.",
category:"Inventory & CBOM",readingTime:"9 min",evidence:["[Illustrative]","[Measured]"],
summary:"Scanner coverage is not cryptographic inventory completeness. Close blind spots by combining discovery methods with named owners, evidence provenance, and explicit unknown records.",
sections:[
{heading:"Treat the 40% figure as a hypothesis, not a universal statistic",paragraphs:[
"An inventory-gap headline can attract attention, but a percentage such as 40% should not be presented as a universal measured fact without a defined study, population, method, and denominator. The defensible point is broader: automated scanners have blind spots, and an organization should measure its own coverage rather than assume that discovered assets equal all cryptographic use.",
"Static scanning can find library calls and hard-coded algorithm names but miss reflection, generated code, dynamically loaded providers, native modules, and cryptography hidden behind service APIs. Network scanning sees exposed protocol behavior but not internal signing, storage encryption, device firmware, or offline systems. Cloud inventories may identify managed services without revealing their cryptographic configuration. Vendor questionnaires can surface dependencies but remain declarations until independently verified.",
"An empty scan result is ambiguous. It may mean no cryptography was found, the scanner lacked permission, the target was unreachable, the code path was inactive, or the relevant asset was outside scope. An inventory that collapses these outcomes into 'no crypto' creates false confidence."
]},
{heading:"Build a multi-source discovery model",paragraphs:[
"Combine source-code and dependency analysis, binary and container inspection, endpoint TLS testing, certificate discovery, HSM and KMS inventories, cloud configuration review, architecture interviews, procurement records, vendor attestations, and runtime telemetry. Each source has a different detection boundary. Record the method and coverage with every finding.",
"Use a canonical asset identity to connect observations across sources. A public hostname, Kubernetes service, cloud load balancer, repository, certificate, and HSM key may all belong to one service but have different identifiers. Maintain the relationship graph rather than flattening everything into one spreadsheet row.",
"Every record should include technical owner, business owner, environment, source, observation date, confidence, algorithm or protocol, use case, dependency, and next verification action. Unknown owner is a risk item, not a blank field."
]},
{heading:"Make unknowns visible and actionable",paragraphs:[
"Create explicit states such as observed, owner-declared, inferred, not scanned, inaccessible, out of scope, and unknown. These states prevent teams from interpreting missing evidence as absence. Include the reason a scan did not run and the identity of the person responsible for resolving it.",
"Prioritize gaps using exposure, data lifespan, business criticality, and dependency centrality. An unknown public TLS edge may be urgent because it handles long-lived sensitive data. An unowned code-signing service may be urgent because it controls firmware releases. The score should explain the drivers rather than hide them behind one composite number.",
"Set a service-level objective for inventory freshness. Define how often assets are rescanned, how changes trigger revalidation, and how ownership is reassigned when teams or vendors change."
]},
{heading:"Track A and Track B need different evidence",paragraphs:[
"Track A discovery identifies key agreement and TLS behavior: termination points, protocol versions, supported and selected groups, fallback, session resumption mode, and wire-size effects. A scanner may identify a TLS endpoint but still cannot prove the group selected for every connection. That requires connection-level handshake evidence.",
"Track B discovery identifies certificate issuers, public-key and signature algorithms, trust stores, signing services, HSMs, certificate chains, and relying parties. A certificate scanner may parse a chain but cannot establish that every managed or embedded client trusts the issuer. Trust-store distribution and application validation require separate evidence.",
"Keep the two clocks separate in the roadmap. Shared inventory and ownership do not make the technical work identical. See /pqc-migration, /work, /projects, and /tools for the system architecture and assessment model."
]},
{heading:"Use protocol and certificate evidence to validate claims",paragraphs:[
"[Illustrative] For an approved TLS endpoint, capture a handshake and inspect ServerHello. A successful s_client invocation is useful for reachability and negotiation testing, but the decoded packet is needed to establish the selected group.",
"Example commands:"
],code:"openssl s_client -connect service.example:443 -servername service.example -tls1_3 -brief\ntshark -r endpoint.pcapng -Y 'tls.handshake.type == 2' -V\nopenssl s_client -connect service.example:443 -servername service.example -showcerts </dev/null"},
{heading:"Owner accountability closes the gap",paragraphs:[
"Assign every critical asset a named accountable owner and a technical contact. Ownership includes confirming scope, validating findings, documenting exceptions, planning remediation, and approving residual risk. Shared services need clear responsibility boundaries between platform teams and application teams.",
"Create work items from each unresolved inventory gap. An issue should identify the asset, evidence missing, business impact, required verification, owner, due date, and closure evidence. Do not close an item merely because a team updated a spreadsheet; require a test, configuration record, certificate sample, or other source that answers the original question.",
"Vendor dependencies need contractual and technical follow-up. Record which service is managed externally, what cryptographic controls are documented, what evidence the vendor can supply, and what happens if the vendor cannot meet a required migration milestone."
]},
{heading:"Report coverage honestly",paragraphs:[
"[Measured] Publish the actual number of assets discovered, assessed, verified, inaccessible, and unknown, with denominators and collection dates. [Illustrative] Mark estimated scanner blind spots as hypotheses until measured in the environment. Do not repeat a generic percentage as if it were a universal result.",
"An inventory is a living control, not a one-time scan export. It becomes useful when it identifies what is known, what remains unknown, who owns each gap, and what evidence will close it. A label is not a measurement."
]}
]};