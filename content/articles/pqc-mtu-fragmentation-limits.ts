import type { Article } from "./types";
export const article: Article = {
slug:"pqc-mtu-fragmentation-limits",
title:"PQC Wire-Size Effects: Measuring ClientHello Packet Expansion and MTU Fragmentation Limits",
description:"A measurement method for hybrid TLS ClientHello expansion, TLS record sizing, TCP segmentation, IP fragmentation, retransmission, and path MTU constraints.",
category:"Protocol Evidence",readingTime:"9 min",evidence:["[Specification-Derived]","[Measured]"],
summary:"Hybrid key shares and larger certificate messages change the wire budget. Measure TLS records, TCP segments, and IP packets independently instead of treating them as one size.",
sections:[
{heading:"Why bytes on the wire become a migration constraint",paragraphs:[
"Post-quantum cryptography changes more than CPU cost. Larger key shares and signatures alter the size and timing of protocol messages. In TLS 1.3, a hybrid key share can expand ClientHello substantially relative to a classical X25519 offer. Certificate chains and CertificateVerify messages can also grow when post-quantum signatures enter Track B. These changes interact with path MTU, TCP segmentation, retransmission, middleboxes, and handshake timeout behavior.",
"A common measurement error is to report one number called handshake size. That number may mean the raw key-exchange value, a TLS handshake message, a TLS record, a TCP payload, an IP packet, or all packets in a flow. These are different layers and cannot be compared without stating the layer and capture point. A packet capture at the client can also differ from a capture at a proxy or server due to offload, segmentation, encapsulation, or retransmission.",
"The practical principle is to keep the wire budget explicit. Measure ClientHello bytes, TLS record bytes, TCP payload bytes, IP packet lengths, and total handshake traffic separately. Record direction, retransmissions, fragmentation, and the path where the capture was taken."
]},
{heading:"Establish a defensible baseline",paragraphs:[
"Start with a classical TLS 1.3 baseline using the same client, server, certificate chain, cipher-suite policy, network path, DNS result, and capture method as the hybrid test. Then change only the group policy and repeat. A separate Track B experiment can later change certificate algorithms and chain composition. Changing both key exchange and certificate profiles at once makes attribution difficult.",
"[Specification-Derived] X25519 uses a 32-byte raw key share. X25519MLKEM768 carries a 1,216-byte client key-exchange value: 1,184 bytes of ML-KEM-768 public key plus 32 bytes of X25519. The server key-exchange value is 1,120 bytes: 1,088 bytes of ML-KEM ciphertext plus 32 bytes of X25519. These are algorithm payload sizes, not total extension or packet sizes.",
"[Measured] Record actual message lengths from each capture. Do not label the difference between 32 and 1,216 bytes as the full ClientHello increase; extension framing, supported_groups, other extensions, padding, and additional key shares contribute to the final length."
]},
{heading:"Capture and decode at multiple layers",paragraphs:[
"[Illustrative] Capture the full TCP flow with a filter that isolates the test endpoint. Use a fresh process and connection for each run. Avoid mixing a resumed session with a full handshake in the same measurement group unless the objective is specifically to compare them.",
"Example commands:"
],code:"sudo tcpdump -i eth0 -s 0 -w hybrid.pcapng 'host 203.0.113.10 and tcp port 443'\ntshark -r hybrid.pcapng -Y 'tls.handshake.type == 1' -V\ntshark -r hybrid.pcapng -Y 'tcp.len > 0' -T fields -e frame.number -e ip.len -e tcp.len -e tcp.seq -e tcp.analysis.retransmission"},
{heading:"Do not confuse segmentation with fragmentation",paragraphs:[
"TCP segmentation divides a byte stream into TCP segments sized for path and negotiated transport behavior. IP fragmentation divides an IP datagram into fragments when fragmentation is permitted and required by packet size. TLS record boundaries are independent of TCP segment boundaries: a TLS record may span multiple TCP segments, and a TCP segment may contain parts of more than one record. A large ClientHello does not automatically mean IP fragmentation occurred.",
"The path MTU is the maximum IP packet size that can traverse a path without fragmentation at that layer. Ethernet commonly uses a 1,500-byte MTU, but tunnels, VPNs, overlays, mobile networks, and cloud paths may reduce effective MTU. TCP MSS accounts for IP and TCP headers, while encapsulation can reduce available payload further. A packet capture on a host with segmentation offload may display apparent oversized segments that are not transmitted as such on the wire.",
"[Measured] Confirm fragmentation using IP-level fields and capture at a point where offload does not distort interpretation. Check TCP retransmission analysis, duplicate acknowledgements, handshake latency, and loss. A timeout is not proof of MTU failure; correlate packet sizes, path behavior, and repeatable tests."
]},
{heading:"A controlled MTU test matrix",paragraphs:[
"Test representative path conditions rather than a single office LAN. Include direct Internet, VPN, service-mesh overlay, mobile carrier, and any CDN or reverse-proxy termination path relevant to the application. Vary MTU in a controlled lab and retain the same cryptographic configuration. Record whether ClientHello is delivered, whether the server responds, whether a retry occurs, and whether the handshake completes.",
"A useful matrix contains baseline X25519, hybrid X25519MLKEM768, hybrid with a reduced MTU, hybrid through each proxy layer, and repeated runs under modest packet loss. Report median and tail handshake duration, bytes by layer, retransmissions, failure rate, and selected group. If fallback occurred, record the actual ServerHello group; do not count it as a successful hybrid trial.",
"Keep sample size and environment visible. A result from one Linux interface and one path is not a universal MTU limit. If the capture is incomplete or offload behavior is uncertain, label the affected metric unknown rather than presenting false precision."
]},
{heading:"Track A and Track B need separate wire budgets",paragraphs:[
"Track A covers key agreement and the TLS key-share exchange. Track B covers certificates, certificate chains, CertificateVerify signatures, trust stores, and relying-party support. A Track A experiment should not be used to estimate the full certificate expansion expected from ML-DSA or SLH-DSA. Likewise, a certificate-chain measurement does not prove hybrid key exchange.",
"For Track B, capture Certificate and CertificateVerify messages, record each certificate's DER length, count chain elements, and identify signature algorithms. Compare leaf-only, intermediate, and full-chain bytes. Include client trust-store and path-building behavior because larger signatures can interact with certificate-size limits, inspection devices, and application protocol constraints.",
"A migration plan should assign independent owners and milestones to both tracks. Link the evidence to /pqc-migration, /projects, /work, and /tools so system owners can map findings to inventory and remediation plans."
]},
{heading:"What to publish",paragraphs:[
"Publish the capture point, interface, MTU, offload state, software versions, TLS settings, test path, sample count, and measurement definitions. Label payload sizes [Specification-Derived], actual packet and message lengths [Measured], and proposed test commands [Illustrative]. Include pcap hashes or sanitized extracts where safe and practical.",
"The engineering conclusion should identify which layer is constrained and what evidence supports that diagnosis. A larger ClientHello is a fact; an MTU-related outage is a hypothesis until correlated with packet delivery and path behavior. A label is not a measurement."
]}
]};