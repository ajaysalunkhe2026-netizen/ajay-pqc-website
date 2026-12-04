import type { Article } from "./types";
export const article: Article = {
slug:"x25519mlkem768-silent-classical-fallback",
title:"Detecting Silent Classical Fallback in X25519MLKEM768: Why Handshake Success Doesn't Prove Quantum Safety",
description:"How to identify classical TLS negotiation hidden behind a successful connection, using ClientHello and ServerHello evidence, packet capture, and operational telemetry.",
category:"Protocol Evidence",readingTime:"10 min",evidence:["[Specification-Derived]","[Measured]"],
summary:"TLS success is an availability signal, not a cryptographic assurance. Establish what the client offered, what the server selected, and whether a fallback path was used.",
sections:[
{heading:"A green handshake can conceal a failed migration objective",paragraphs:[
"The most dangerous migration result is not always a hard failure. A hard failure attracts attention. A silent classical fallback can leave an application healthy while the intended post-quantum protection is absent. A load balancer may route a request to an older node, a peer may not recognize the intended hybrid group, or policy may permit a classical group after negotiation fails. The application sees HTTP 200; the security team sees a green availability dashboard. Neither observation answers which key exchange was selected.",
"A completed TLS handshake proves that the peers established a TLS session under some mutually acceptable parameters. It does not prove that X25519MLKEM768 was selected. It also does not prove that every connection in a fleet followed the same path. Quantum-readiness claims must be scoped to observed connections and their negotiated parameters.",
"Use the language Capability ≠ Config ≠ Selected Group. Capability is the implementation's ability to support the hybrid group. Configuration is the effective policy at the process and listener. Selection is the group in the ServerHello for the specific connection. A label is not a measurement."
]},
{heading:"Define exactly what counts as fallback",paragraphs:[
"[Specification-Derived] For TLS 1.3, the client sends supported_groups and may send key_share entries in ClientHello. The server chooses a group and communicates the selected key share in ServerHello for an ordinary (EC)DHE handshake. If the server selects a classical group, the session is classical for that handshake even if the client offered a hybrid share.",
"Do not use one ambiguous metric called PQC fallback. Separate at least four outcomes: hybrid selected; classical selected after hybrid was offered; no mutually supported group and handshake failed; and retry/recovery behavior where a HelloRetryRequest changes the client share. If session resumption is in scope, distinguish PSK-only psk_ke from PSK with fresh DHE psk_dhe_ke. The resumed-session mode changes what can be asserted about fresh key agreement.",
"Fallback can be caused by configuration drift, unsupported libraries, provider loading failures, group-name mismatches, proxy termination, stale pools, policy ordering, or network devices that reject expanded ClientHello messages. A measurement system should record a reason only when evidence supports it. Otherwise use unknown rather than guessing."
]},
{heading:"Build a connection-level evidence record",paragraphs:[
"A useful event schema binds the cryptographic result to the connection. Include a unique connection identifier, timestamp, client and server identity, TLS version, cipher suite, offered groups, client key-share groups, selected group, PSK mode if resumed, negotiated ALPN, endpoint or proxy hop, software build, and capture or telemetry source. Keep the raw evidence reference and a digest of the capture where retention policy permits.",
"[Measured] Selected group should be populated from the decoded ServerHello, not copied from a configuration file. The ClientHello offer should be stored separately. If the capture starts after the handshake, if the connection is resumed and relevant extensions are unavailable, or if the TLS terminator hides the handshake, record the evidence gap explicitly. Do not backfill a selection from a fleet default.",
"For large fleets, sampling can reduce packet volume, but it changes the strength of the claim. Report the sampling method, denominator, coverage by listener and region, and the number of connections with unknown results. A percentage without a denominator and coverage statement is not an audit-ready measurement."
]},
{heading:"Reproduce and decode the handshake",paragraphs:[
"[Illustrative] On a test client whose OpenSSL build supports the group, request TLS 1.3 and the hybrid group. Capture on the client or server interface. Pin the binary and provider configuration; command syntax and supported names vary by build.",
"Example client command:"
],code:"openssl version -a\nopenssl s_client -connect pqc-test.example:443 -servername pqc-test.example -tls1_3 -groups X25519MLKEM768 -brief"},
{heading:"Use ServerHello as the selection checkpoint",paragraphs:[
"[Specification-Derived] A packet capture can show whether the server actually selected the intended group. The following filters expose the ClientHello and ServerHello for manual decoding. Keep the complete verbose decode when a field extraction is unsupported by the installed tshark version."
],code:"tshark -r flow.pcapng -Y 'tls.handshake.type == 1 || tls.handshake.type == 2' -V\ntshark -r flow.pcapng -Y 'tls.handshake.type == 2' -T fields -e frame.number -e tls.handshake.extensions_key_share_group"},
{heading:"Interpret the wire-size signal carefully",paragraphs:[
"[Specification-Derived] The raw hybrid client key share for X25519MLKEM768 is 1,216 bytes, comprising an 1,184-byte ML-KEM-768 public key and a 32-byte X25519 share. The server share is 1,120 bytes, comprising a 1,088-byte ML-KEM ciphertext and a 32-byte X25519 share. The values exclude TLS extension framing, record headers, other extensions, certificates, and TCP/IP overhead.",
"[Measured] Compare the actual ClientHello length with a classical baseline and correlate it with the ServerHello group. A large ClientHello is evidence that a large offer was sent, not that the server accepted it. Conversely, a short capture may be truncated or may not include the relevant record. Track packet length, fragmentation, retransmissions, alerts, and selected group as separate dimensions."
]},
{heading:"Control fallback without breaking availability",paragraphs:[
"A mature rollout has an explicit fallback policy. For a transitional service, classical fallback may be permitted for a limited cohort while emitting a high-severity telemetry event and a remediation deadline. For a sensitive path, policy may require hybrid selection and fail closed if it cannot be negotiated. Neither policy is universally correct; the decision depends on threat model, service criticality, interoperability, and recovery requirements.",
"Canary every termination layer and pool member. Verify direct-origin, edge, internal service-to-service, and mobile-client paths independently. Include failure injection for old library versions, missing providers, unsupported group identifiers, and MTU-sensitive paths. Test both full handshakes and resumed sessions. A TLS session ticket can resume a session without automatically proving a fresh hybrid key exchange; inspect the ServerHello and PSK mode.",
"Track A and Track B have separate clocks. Track A is the key-agreement path described here. Track B covers certificate chains, root trust stores, signature algorithms, and relying-party behavior. An endpoint can negotiate a hybrid key exchange while still presenting classical certificates. See /pqc-migration, /tools, /projects, and /work for related system-level context."
]},
{heading:"Reporting and evidence boundaries",paragraphs:[
"A defensible report labels each claim. [Measured] means the connection trace, logs, or controlled experiment directly observed the result. [Specification-Derived] means the behavior follows the relevant TLS and algorithm specifications. [Illustrative] means the command, policy, or example is a template and has not been run against the reader's environment. Keep these labels visible in dashboards and export files.",
"If a deployment report cannot distinguish a selected hybrid group from a classical fallback, it should not say quantum-safe, PQC negotiated, or hybrid complete. It should say selection is not yet measured. This is not a failure of reporting; it is an accurate description of the evidence gap. A label is not a measurement."
]}
]};