import type { Article } from "./types";

export const article: Article = {
  slug: "self-hosted-hybrid-tls-nginx-apache",
  title: "Self-Hosted Hybrid TLS in 2026: Why Most Nginx and Apache Servers Remain Classical (and How to Fix It)",
  description: "An operator-focused guide to X25519MLKEM768 on self-hosted Nginx and Apache: OpenSSL dependencies, explicit group restrictions, verification, and operational trade-offs.",
  category: "Protocol Evidence",
  readingTime: "14 min",
  evidence: ["[Measured]", "[Specification-Derived]", "[Illustrative]"],
  summary: "Hybrid TLS adoption at managed edges does not establish hybrid negotiation at self-hosted origins. Inspect the actual OpenSSL implementation, effective group policy, and selected group for each connection.",
  sections: [
    {
      heading: "The adoption picture changes when the edge is removed",
      paragraphs: [
        "[Measured] Public hybrid TLS adoption figures often include connections terminated by large CDN and managed-edge platforms. Those observations cannot automatically be interpreted as measurements of independently administered Nginx and Apache origin servers.",
        "There is no sufficiently complete, independently verified global inventory of self-hosted Nginx and Apache endpoints from which to assign a defensible adoption percentage. This article therefore does not invent one.",
        "[Illustrative] A browser may negotiate hybrid TLS with a CDN while the CDN-to-origin connection remains classical. These are separate TLS connections and separate cryptographic boundaries. Identify the termination point before counting an endpoint as hybrid.",
        "The operator question is narrower: can this specific server offer X25519MLKEM768, does its effective configuration permit it, and did a real connection select it?"
      ]
    },
    {
      heading: "What hybrid means here",
      paragraphs: [
        "This article covers Track A only: TLS 1.3 hybrid key agreement using X25519MLKEM768. It combines X25519 with ML-KEM-768, standardized in NIST FIPS 203.",
        "[Specification-Derived] The TLS NamedGroup codepoint for X25519MLKEM768 is 0x11EC. The group changes key agreement; it does not change the certificate public key, certificate signature, CA chain, or trust-store requirements.",
        "Track B—certificates and signatures, including ML-DSA under NIST FIPS 204—is a separate migration. A classical certificate can be presented during a TLS connection that successfully negotiates hybrid key agreement.",
        "Modern browser TLS implementations offer X25519MLKEM768. The browser offer does not establish that the server supports or selects it."
      ]
    },
    {
      heading: "Why self-hosted servers differ from managed edge platforms",
      paragraphs: [
        "With a managed edge, the provider controls the TLS termination implementation, library lifecycle, and much of the cryptographic policy. The origin application may not need a TLS configuration change for the browser-facing connection.",
        "On a self-hosted server, the operator owns the web-server build, linked TLS library, effective configuration, reload process, and production verification.",
        "A recent Nginx or Apache package does not by itself establish hybrid capability. Nor does TLS 1.3 support. The actual OpenSSL implementation and group policy both matter.",
        "Capability ≠ Config ≠ Selected Group. A label is not a measurement."
      ]
    },
    {
      heading: "Blocker one: OpenSSL version",
      paragraphs: [
        "[Specification-Derived] OpenSSL 3.5 introduced support for the X25519MLKEM768 TLS group. A web server using OpenSSL 3.0.x cannot offer that group through that implementation.",
        "Standard Ubuntu 22.04 and 24.04 package environments commonly use OpenSSL 3.0.x. Verify the actual server build and runtime library rather than relying only on the operating-system label.",
        "For Nginx, inspect build information and dynamic dependencies:"
      ],
      code: "nginx -V 2>&1\nldd \"$(command -v nginx)\" | grep -E 'libssl|libcrypto'\n",
      bullets: [
        "nginx -V reports build information and may report the runtime OpenSSL version when it differs.",
        "ldd shows dynamically linked dependencies; a statically linked OpenSSL build may not appear as a separate libssl dependency.",
        "For a running process, inspect loaded libraries when build-time and runtime details could differ."
      ]
    },
    {
      heading: "Blocker two: an explicit classical-only group list",
      paragraphs: [
        "An old explicit group list can override newer OpenSSL defaults. For example, a configuration that names only X25519, prime256v1, and secp384r1 excludes X25519MLKEM768 even when the server uses OpenSSL 3.5.",
        "[Illustrative] The following is a classical-only Nginx directive:"
      ],
      code: "ssl_ecdh_curve X25519:prime256v1:secp384r1;",
      bullets: [
        "On a compatible OpenSSL 3.5+ build, the corresponding hybrid-preferred list is shown in Section 06.",
        "Do not add the hybrid group name to an OpenSSL 3.0 deployment and expect the missing implementation to appear. Depending on the build, the configuration may be rejected.",
        "If no custom group policy is required, removing the old explicit directive and using the supported OpenSSL defaults may be simpler."
      ]
    },
    {
      heading: "Practical Nginx path",
      paragraphs: [
        "Case A — OpenSSL 3.5+ and no explicit curve list. Inspect the complete effective configuration. If TLS 1.3 is allowed and no other crypto policy excludes the group, OpenSSL 3.5 defaults include X25519MLKEM768. This is a capability/configuration assessment, not proof of selection.",
        "Case B — OpenSSL 3.5+ with an old curve list. Locate the directive and replace the classical-only list while retaining classical fallbacks:"
      ],
      code: "sudo nginx -T 2>&1 | grep -nE 'ssl_protocols|ssl_ecdh_curve'\nsudo grep -Rni 'ssl_ecdh_curve' /etc/nginx/\n\n# OpenSSL 3.5+ only\nssl_ecdh_curve X25519MLKEM768:X25519:prime256v1:secp384r1;\n\nsudo nginx -t\nsudo systemctl reload nginx",
      bullets: [
        "The hybrid group is first; X25519, P-256, and P-384 remain available as classical alternatives.",
        "Case C — OpenSSL 3.0.x: changing the group list is not a fix. Choose a supported OS/TLS stack upgrade, a maintained side-by-side OpenSSL 3.5+ build with a compatible Nginx binary, a hybrid-capable edge in front, or a documented classical deployment until upgrade is practical.",
        "A side-by-side library requires explicit ownership of library paths, patching, compatibility tests, monitoring, and rollback. It is not a simple library replacement."
      ]
    },
    {
      heading: "Apache HTTP Server equivalent",
      paragraphs: [
        "Apache mod_ssl also depends on its actual OpenSSL implementation. Inspect the Apache build, loaded SSL module, and linked libraries:"
      ],
      code: "apachectl -V\napachectl -M | grep ssl\nldd \"$(command -v apache2)\" | grep -E 'libssl|libcrypto'\n# On httpd-based distributions, inspect httpd instead.",
      bullets: [
        "Search for explicit group restrictions with: sudo grep -RniE 'SSLOpenSSLConfCmd +(Groups|Curves)|SSLECDHCurve' /etc/apache2 /etc/httpd /usr/local/apache2/conf 2>/dev/null",
        "On a compatible OpenSSL 3.5+ implementation, use SSLOpenSSLConfCmd Groups X25519MLKEM768:X25519:prime256v1:secp384r1.",
        "Validate with apachectl configtest, then reload apache2 or httpd according to the distribution.",
        "If there is no explicit restriction, inspect OpenSSL defaults before adding another directive. Exact support depends on the OpenSSL version used by mod_ssl."
      ],
      code: "<VirtualHost *:443>\n    ServerName example.com\n    SSLEngine on\n    SSLProtocol -all +TLSv1.2 +TLSv1.3\n    SSLOpenSSLConfCmd Groups X25519MLKEM768:X25519:prime256v1:secp384r1\n    SSLCertificateFile /etc/ssl/certs/example.crt\n    SSLCertificateKeyFile /etc/ssl/private/example.key\n</VirtualHost>"
    },
    {
      heading: "Network side effects and operational telemetry",
      paragraphs: [
        "[Specification-Derived] The hybrid client key share adds approximately 1.2 KB compared with a classical X25519 key share. This is a key-exchange contribution estimate, not a universal measurement of total ClientHello growth. Actual wire size includes extensions, framing, and other handshake data.",
        "Larger ClientHello messages can change TCP segmentation and interact with packet loss, middleboxes, inspection devices, path MTU, and fragmentation behavior. A larger ClientHello does not automatically cause an MTU failure, but some network paths may show intermittent failures or additional latency.",
        "For Nginx, log the selected group using $ssl_curve:"
      ],
      code: "http {\n    log_format pqc_tracking '$remote_addr host=$host ' \n        'protocol=$ssl_protocol group=$ssl_curve ' \n        'status=$status request_time=$request_time';\n    access_log /var/log/nginx/pqc-access.log pqc_tracking;\n}\n\nsudo tail -f /var/log/nginx/pqc-access.log",
      bullets: [
        "Illustrative hybrid observation: protocol=TLSv1.3 group=X25519MLKEM768.",
        "Illustrative classical observation: protocol=TLSv1.3 group=X25519.",
        "Monitor by network/ASN where available, region, client family, selected group, failure rate, and latency. Avoid treating source IP as a reliable individual user identifier.",
        "A selected-group log is more useful than a generic TLS-success counter, but it still needs coverage and sampling context."
      ]
    },
    {
      heading: "Verification: prove the selected group",
      paragraphs: [
        "Use an OpenSSL 3.5+ client and force the hybrid group against the real hostname. Replace example.com with the endpoint under test:"
      ],
      code: "openssl s_client \\\n  -connect example.com:443 \\\n  -servername example.com \\\n  -tls1_3 \\\n  -groups X25519MLKEM768 \\\n  -brief </dev/null",
      bullets: [
        "Expected evidence includes a completed TLS 1.3 connection and a negotiated group reported as X25519MLKEM768. Output formatting varies by OpenSSL version.",
        "This proves that the tested endpoint accepted a connection when the client offered only the requested hybrid group. It does not prove every node, hostname, region, or client behaves identically.",
        "Test classical fallback separately with: openssl s_client -connect example.com:443 -servername example.com -tls1_3 -groups X25519 -brief </dev/null.",
        "Then test ordinary negotiation without forcing a group. Record the group actually negotiated. A forced hybrid test proves acceptance; it does not establish what ordinary clients select.",
        "Browser DevTools may show TLS protocol details, but a TLS 1.3 label alone is not proof of hybrid key agreement. If the browser does not expose the named group, use server-side group logging or a suitable packet diagnostic.",
        "Handshake success alone is not proof."
      ]
    },
    {
      heading: "Operator decision tree",
      paragraphs: [
        "Start by identifying where browser TLS terminates. If a CDN or managed edge terminates the browser connection, verify the provider's selected group and assess edge-to-origin TLS separately. The origin does not become hybrid merely because the edge is hybrid.",
        "For self-hosted Nginx or Apache, inspect the actual OpenSSL implementation. With OpenSSL 3.5+, inspect TLS 1.3 policy and explicit group restrictions. With OpenSSL 3.0.x, rank the options: supported OS/TLS upgrade; maintained side-by-side OpenSSL 3.5+ build; hybrid-capable edge; or documented classical operation.",
        "Classical X25519 can remain an acceptable transitional state when an upgrade is unsafe, a validated environment constrains changes, compatibility is under investigation, or rollback and client coverage are incomplete. Record the limitation, owner, evidence, and migration dependency. An honest classical status is better than an unsupported hybrid-readiness claim."
      ],
      bullets: [
        "CDN/managed edge → verify edge selection; separately assess origin connection.",
        "Self-hosted + OpenSSL 3.5+ → inspect effective group configuration and test selection.",
        "Self-hosted + OpenSSL 3.0.x → choose and document an upgrade or transitional architecture.",
        "After any change → run forced hybrid, forced classical, and ordinary negotiation tests."
      ]
    },
    {
      heading: "Track A and Track B remain separate",
      paragraphs: [
        "Track A covers hybrid key agreement: X25519MLKEM768 and the TLS 1.3 negotiation that selects it. This article addresses that track.",
        "Track B covers certificate infrastructure and signatures: CA hierarchy, certificate issuance, trust stores, ML-DSA, client compatibility, HSM support, and certificate-chain transmission costs. ML-DSA is standardized in NIST FIPS 204.",
        "A successful Track A negotiation does not mean the certificate chain has migrated. A classical certificate does not negate a measured hybrid key agreement. Maintain separate readiness and evidence records for both tracks.",
        "Hybrid key agreement is the easier part. Certificate and signature migration remains a separate, harder engineering programme."
      ]
    },
    {
      heading: "Production evidence record",
      paragraphs: [
        "A useful production record includes hostname and port, TLS termination layer, Nginx/Apache version, actual OpenSSL version, TLS protocol, configured groups, selected group, classical fallback result, tested client families, network coverage, failures and latency, certificate-track status, and the evidence source.",
        "[Illustrative] Example record: endpoint example.com; self-hosted Nginx; OpenSSL 3.5.x; hybrid group permitted; forced hybrid test successful; forced classical test successful; ordinary test selected X25519MLKEM768; production group distribution not yet measured; network compatibility not yet measured; certificates remain classical.",
        "Do not turn unknown values into successful results. A laboratory handshake is bounded by its endpoint, client, version, configuration, and network path."
      ]
    },
    {
      heading: "Evidence boundary",
      paragraphs: [
        "[Measured] No new production-server measurements or global self-hosted adoption percentage are claimed in this article. A measured statement must identify the actual test or observation.",
        "[Specification-Derived] Algorithm definitions, group identifiers, implementation requirements, and encoded-size characteristics derive from published standards and implementation documentation.",
        "[Illustrative] Configuration examples, commands, diagrams, and inventory records are templates. They are not evidence that a particular external server has been tested.",
        "An installed library does not prove hybrid capability in the running process. A configured group does not prove that the group was selected. A successful handshake does not prove hybrid key agreement.",
        "Capability ≠ Config ≠ Selected Group. A label is not a measurement. Lab view. Measure your own wire."
      ]
    }
  ]
};
