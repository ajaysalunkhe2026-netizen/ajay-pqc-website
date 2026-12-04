import type { Article } from "./types";
export const article: Article = {
slug:"cyclonedx-cbom-generator-compliance",title:"Automating Cryptographic Discovery: Generating Audit-Ready CycloneDX CBOM Reports for PQC",
description:"How to build a traceable cryptographic bill of materials with component identity, algorithm usage, evidence provenance, coverage gaps, and CycloneDX export.",
category:"Inventory & CBOM",readingTime:"9 min",evidence:["[Illustrative]","[Measured]"],
summary:"A CBOM is useful only when it records where cryptography was found, how the finding was verified, who owns it, and what the scan could not see.",
sections:[
{heading:"Why a software bill of materials is not enough",paragraphs:[
"A conventional SBOM identifies software components and dependencies. A cryptographic bill of materials adds visibility into cryptographic assets and their use: algorithms, key sizes, protocols, certificates, cryptographic libraries, HSMs, trust anchors, and the systems that depend on them. This additional view matters for post-quantum migration because the same library may expose multiple algorithms while applications use only a subset.",
"A CBOM is not a magical network scanner. Static source inspection can miss dynamically loaded providers, runtime configuration, managed cloud services, firmware, and cryptography hidden behind APIs. Network scans can see exposed protocol behavior but not necessarily internal signing or storage encryption. Interviews can reveal vendor dependencies but are not wire evidence. The report must state which collection methods were used.",
"The goal is not to maximize the number of rows. It is to create traceable records with an owner, a source, a confidence level, and a verification path."
]},
{heading:"Model evidence provenance in each finding",paragraphs:[
"Each finding should identify the asset, environment, owner, cryptographic component, algorithm and parameter set, operation, protocol, location, source method, observation time, confidence, and evidence reference. Include status such as observed, inferred, declared, or unknown. Avoid converting an inferred dependency into a measured runtime fact.",
"[Illustrative] A CBOM record might identify an endpoint's TLS 1.3 negotiated group, the server certificate signature algorithm, the certificate chain, and the library version. These are distinct findings. The selected TLS group should come from ServerHello evidence; the certificate signature algorithm should come from parsing the certificate; the library version should come from a reliable software inventory source.",
"Do not conflate cryptographic algorithm metadata with a compliance conclusion. A component may contain ML-KEM support without using it, or use a hybrid group while retaining classical certificates. The CBOM should describe the facts and let policy map them to migration actions."
]},
{heading:"Example machine-readable record",paragraphs:[
"[Illustrative] The following compact JSON fragment shows the kinds of provenance fields that should accompany a cryptographic observation. It is a conceptual data model, not a complete CycloneDX schema instance. Validate the final export against the exact CycloneDX CBOM version and schema your consumers require."
],code:JSON.stringify({asset:"edge-api-01",owner:"platform-network",environment:"production",observation:{type:"tls-negotiated-group",value:"X25519MLKEM768",codepoint:"0x11EC",status:"measured",source:"ServerHello packet decode",observed_at:"2026-12-04T10:00:00Z",evidence_ref:"sha256:replace-with-capture-digest"},coverage:{scope:"sampled-edge-listener",sampling:"1 in 100 connections",unknowns:["internal-origin-listeners"]}},null,2)},
{heading:"Collect Track A and Track B independently",paragraphs:[
"Track A discovery should enumerate TLS termination points, protocol versions, cipher suites, offered and selected groups, PSK modes, fallback behavior, and key-share sizes. A single scan of the public domain is not enough if the organization also has private ingress, service mesh, VPN, API gateway, and partner connections.",
"Track B discovery should inventory certificate issuers, profiles, public-key algorithms, signature algorithms, DER sizes, chain depth, trust stores, HSMs, and relying-party support. Measure leaf and intermediate certificate sizes independently. Record who can issue, renew, revoke, and distribute trust anchors.",
"Keep separate owners and clocks. A CBOM can link the two tracks through shared asset identifiers, but should not report one combined completion percentage that hides different evidence requirements."
]},
{heading:"Verification commands and export validation",paragraphs:[
"[Illustrative] For a controlled endpoint, collect a TLS handshake and inspect the negotiated parameters. For a supplied certificate chain, extract DER and record exact file sizes. A packet capture provides stronger evidence than a GUI label when the question is which group was selected."
],code:"openssl s_client -connect service.example:443 -servername service.example -tls1_3 -brief\ntshark -r endpoint.pcapng -Y 'tls.handshake.type == 2' -V\nopenssl x509 -in leaf.pem -outform DER -out leaf.der\nwc -c leaf.der"},
{heading:"Make exports audit-ready",paragraphs:[
"An audit-ready export needs scope, timestamp, tool version, configuration, collection methods, coverage, exclusions, owner mapping, schema version, and validation results. Store the raw evidence or a stable evidence digest where retention and privacy rules allow. A generated file without provenance is only a snapshot with unknown reliability.",
"Validate the export against the published CycloneDX CBOM schema version. Check required properties, references, component identity, duplicate IDs, and unsupported fields. Run validation in CI and preserve the exact validator version. If the export is intended for a compliance workflow, map each requirement to a field and source rather than asserting that the file itself guarantees compliance.",
"See /tools for readiness tooling, /projects for implementation work, /work for inventory architecture, and /pqc-migration for the broader migration model."
]},
{heading:"Limitations and responsible reporting",paragraphs:[
"[Measured] Mark findings measured only when an observation or artifact directly supports them. [Specification-Derived] Use this label for schema or algorithm facts taken from standards. [Illustrative] Keep sample CBOM fragments and unexecuted commands clearly marked. Never present the example record as a scan of a real organization.",
"An automated scanner can miss cryptography in source-generated code, firmware, embedded devices, cloud control planes, HSM partitions, and external providers. An honest CBOM records the blind spots and assigns an owner to close them. A label is not a measurement."
]}
]};