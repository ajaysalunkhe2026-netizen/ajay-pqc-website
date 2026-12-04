import type { Article } from "./types";
export const article: Article = {
slug:"nist-fips-203-ml-kem-migration",title:"Migrating to NIST FIPS 203 (ML-KEM): Real-World Performance Overhead and Deployment Constraints",
description:"Engineering considerations for ML-KEM adoption: parameter sets, hybrid TLS key exchange, wire sizes, performance measurement, interoperability, and rollout constraints.",
category:"Protocol Evidence",readingTime:"9 min",evidence:["[Specification-Derived]","[Measured]"],
summary:"ML-KEM changes key-establishment payloads and implementation requirements. Measure it in the complete protocol path, not only in a primitive benchmark.",
sections:[
{heading:"What FIPS 203 changes—and what it does not",paragraphs:[
"NIST FIPS 203 specifies ML-KEM, a key-encapsulation mechanism designed to establish a shared secret over a public channel. It standardizes parameter sets and algorithm behavior; it does not by itself define how an enterprise deploys TLS, manages certificates, updates endpoints, or measures application impact. Those integration concerns remain system engineering work.",
"ML-KEM is not a digital-signature algorithm and does not replace certificates or signatures. In a hybrid TLS group such as X25519MLKEM768, ML-KEM is combined with a classical key agreement component. The resulting group is a Track A key-establishment choice. Certificate signatures and trust migration belong to Track B.",
"An enterprise should avoid a one-step algorithm swap. Start by mapping supported libraries, providers, hardware acceleration, TLS terminators, client populations, and protocol dependencies. Then test a controlled hybrid configuration against the same baseline used for classical connections."
]},
{heading:"Understand the wire-size budget",paragraphs:[
"[Specification-Derived] In X25519MLKEM768, the client key-exchange value contains an 1,184-byte ML-KEM-768 encapsulation key plus a 32-byte X25519 share, totaling 1,216 bytes. The server key-exchange value contains a 1,088-byte ML-KEM ciphertext plus a 32-byte X25519 share, totaling 1,120 bytes. These values describe raw key-exchange payloads, not full TLS messages.",
"ClientHello expansion depends on the complete extension set, key-share framing, supported groups, padding, and other client behavior. Actual record and packet sizes must be measured. Larger key shares can change segmentation and path behavior even when the cryptographic primitive completes quickly.",
"[Measured] Capture the handshake and report ClientHello, ServerHello, TLS record, TCP payload, and IP packet sizes separately. Do not infer total handshake size from the ML-KEM parameter table."
]},
{heading:"Measure performance at multiple layers",paragraphs:[
"A primitive benchmark can isolate key generation, encapsulation, and decapsulation, but it does not represent end-to-end TLS latency. The handshake includes network round trips, certificate processing, provider dispatch, memory allocation, serialization, scheduling, and possibly proxy hops. Record both microbenchmarks and complete connection measurements.",
"Use a repeatable matrix: classical X25519 baseline, hybrid X25519MLKEM768, different client and server CPU classes, cold and warm process state, full and resumed handshakes, and representative network latency. Report sample count, median, p95 or p99, CPU model, operating system, library build, provider, and compiler options.",
"Do not attribute a latency difference to ML-KEM unless other variables are controlled. A slower run may reflect certificate validation, DNS, CPU frequency scaling, connection reuse, packet loss, or a different network path."
]},
{heading:"Verify selection and interoperability",paragraphs:[
"[Illustrative] Use a controlled OpenSSL client and preserve the exact version and provider configuration. A successful s_client invocation proves that the connection completed, not that the server selected the expected hybrid group.",
"Example command:"
],code:"openssl version -a\nopenssl s_client -connect test.example:443 -servername test.example -tls1_3 -groups X25519MLKEM768 -brief\ntshark -r test.pcapng -Y 'tls.handshake.type == 2' -V"},
{heading:"Deployment constraints beyond the algorithm",paragraphs:[
"Check the entire TLS termination chain. A CDN, WAF, reverse proxy, load balancer, service mesh, or API gateway may negotiate a different connection from the origin. Each hop has its own software build, configuration, and peer population. Test both directions where clients and servers are managed by different teams.",
"Network devices may have assumptions about ClientHello size, TLS extension parsing, or handshake timing. Mobile clients, embedded devices, older operating systems, and enterprise inspection appliances can have different compatibility limits. Include MTU and packet-loss testing rather than assuming that a successful lab LAN test predicts Internet behavior.",
"Define fallback policy deliberately. If classical fallback is permitted during migration, make it observable and time-bounded. If a service requires hybrid selection, test its fail-closed behavior and recovery path. Do not report a classical selection as a successful PQC deployment."
]},
{heading:"Keep Track B on its own schedule",paragraphs:[
"FIPS 203 ML-KEM addresses key establishment. Certificate signature migration requires separate planning for ML-DSA or other approved signature families, certificate profiles, trust anchors, path validation, and relying parties. Track A success does not make a certificate chain post-quantum.",
"Track A metrics should include selected group, fallback, handshake bytes, latency, and compatibility. Track B metrics should include certificate DER size, signature algorithm, chain depth, trust-store support, and renewal workflow. See /pqc-migration, /work, /projects, and /tools for related architecture and assessment work."
]},
{heading:"Evidence and limitations",paragraphs:[
"[Specification-Derived] Label standardized parameter sizes and protocol requirements accordingly. [Measured] Use actual benchmark output and packet captures for runtime claims. [Illustrative] Mark command examples and deployment matrices as templates until run in the target environment.",
"Publish enough detail for another engineer to reproduce the result: binary versions, providers, flags, machine, network, certificate chain, capture point, sample count, and raw output references. A label is not a measurement. The useful migration question is not whether ML-KEM exists in the library, but whether the intended production path selected and sustained the expected hybrid behavior."
]}
]};