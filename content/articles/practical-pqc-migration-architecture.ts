import type { Article } from "./types";
export const article: Article = {
slug:"practical-pqc-migration-architecture",title:"Track A vs. Track B: A Practical PQC Migration Architecture That Separates Key Exchange from PKI",
description:"A system architecture for parallel PQC migration workstreams covering TLS hybrid key exchange, certificates, signatures, trust stores, ownership, and evidence.",
category:"PKI & Signatures",readingTime:"9 min",evidence:["[Specification-Derived]","[Illustrative]"],
summary:"Key agreement and certificate/signature migration have different dependencies and release cycles. Separate their clocks, owners, evidence, and rollback plans while sharing one inventory.",
sections:[
{heading:"One migration programme, two technical clocks",paragraphs:[
"Post-quantum migration is often described as one algorithm replacement. That framing hides two different engineering problems. Track A concerns key establishment: how two endpoints agree on session keys, especially through TLS hybrid groups. Track B concerns public-key infrastructure: how identities are certified, how signatures are created and verified, and which trust anchors and relying parties accept those certificates.",
"Track A changes network protocol behavior and endpoint compatibility. Track B changes certificate issuance, validation, key custody, trust distribution, firmware verification, code signing, and long-lived document signatures. They share inventory, risk governance, and change management, but they do not share one deployment sequence or one completion date.",
"A practical architecture makes both tracks visible and gives each its own owners, test matrix, dependencies, and acceptance criteria. This avoids a misleading enterprise-wide 'PQC complete' flag."
]},
{heading:"Track A: hybrid key agreement",paragraphs:[
"Track A begins with a map of TLS termination points and the software that negotiates connections. Include public edges, reverse proxies, load balancers, API gateways, service meshes, internal RPC, VPNs, and direct-origin services. For each path, record client populations, server libraries, provider configuration, supported groups, key-share behavior, and fallback policy.",
"[Specification-Derived] For TLS 1.3, distinguish group capability, configured policy, ClientHello offer, and ServerHello selection. A hybrid group appearing in supported_groups is not proof that the server selected it. The selected group must be established from the ServerHello key_share for the connection. For resumed sessions, also distinguish PSK-only psk_ke from PSK with fresh DHE psk_dhe_ke.",
"Measure more than success rate. Capture selected group, handshake duration, ClientHello and ServerHello sizes, TLS record bytes, TCP retransmissions, failure alerts, and path MTU behavior. A hybrid key share can increase ClientHello size, and the larger message may expose middlebox or transport constraints."
]},
{heading:"Track B: certificates, signatures, and trust",paragraphs:[
"Track B starts with certificate and signing workflows: public TLS certificates, internal PKI, device identities, code signing, firmware updates, document signing, and service-to-service mTLS. Inventory issuers, profiles, key custody, HSM support, chain depth, signature algorithms, trust stores, revocation, and relying-party implementations.",
"Certificate migration is not only a CA upgrade. A new signature algorithm must be supported by issuance tools, certificate encoders, path builders, trust stores, browsers or agents, hardware devices, inspection appliances, and applications. Larger public keys and signatures can affect certificate DER sizes and chain transmission. Record actual chain sizes and test the full relying-party population.",
"Define transitional verification rules separately from new issuance rules. A system may need to verify an older signature for a retained artifact while refusing to create new signatures with the retired algorithm. That requires lifecycle policy, key management, and audit evidence."
]},
{heading:"Shared architecture and inventory model",paragraphs:[
"Both tracks should use a common asset identity and ownership model. A service record should link endpoints, certificates, cryptographic libraries, business owners, technical owners, dependencies, and evidence. But each observation should retain its own source and scope. A ServerHello capture, a certificate DER parse, and a vendor declaration are not interchangeable evidence types.",
"Build an inventory that makes unknowns first-class. Record unscanned environments, missing owners, unknown vendor dependencies, incomplete trust-store coverage, and unverified runtime paths. A scanner's silence is not evidence that an asset contains no cryptography. Every gap needs an owner and a next verification action.",
"Prioritize by exposure, data lifespan, business criticality, and dependency centrality. Track A urgency may be driven by harvest-now-decrypt-later exposure. Track B urgency may be driven by long-lived signatures, root trust dependencies, or firmware validation constraints."
]},
{heading:"Operational gates and rollback",paragraphs:[
"Track A gates should require representative client/server compatibility, measured selected groups, defined fallback behavior, performance and wire-size baselines, and rollback procedures. Test each TLS terminator independently; a successful edge handshake does not prove that an internal origin connection is hybrid.",
"Track B gates should require test certificates, chain construction, trust-store distribution, HSM signing and verification, relying-party interoperability, renewal and revocation procedures, and a documented legacy verification policy. Keep test and production trust domains separate.",
"Do not combine the tracks into one release train. They can progress in parallel with shared governance, but each should ship when its own dependencies and evidence are ready. See /pqc-migration, /work, /projects, and /tools for the related system map and engineering material."
]},
{heading:"A migration dashboard that tells the truth",paragraphs:[
"Show separate Track A and Track B status. For Track A, report tested endpoints, selected-group coverage, fallback rate, unknown sessions, and transport failures. For Track B, report certificate populations, signature algorithms, chain size distributions, trust-store compatibility, and unowned signing systems. Include denominators and excluded assets.",
"Label findings [Measured], [Specification-Derived], or [Illustrative]. A dashboard can be useful for planning, but it cannot turn a declared configuration into measured protocol behavior. Capability ≠ Config ≠ Selected Group. A label is not a measurement.",
"The architecture succeeds when every critical cryptographic dependency has an owner, a testable migration path, an evidence source, and a controlled retirement plan—not when one percentage reaches 100."
]}
]};