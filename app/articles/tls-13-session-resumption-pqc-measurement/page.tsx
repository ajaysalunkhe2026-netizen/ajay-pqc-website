import type { Metadata } from "next";
import Link from "next/link";

const canonical = "https://www.ajaysalunkhe.com/articles/tls-13-session-resumption-pqc-measurement";

export const metadata: Metadata = {
  title: "TLS 1.3 Session Resumption and PQC: Proving a Fresh Hybrid Key Exchange",
  description:
    "A protocol-level and lab-grounded guide to TLS 1.3 PSK resumption, psk_dhe_ke versus psk_ke, X25519MLKEM768 (0x11EC), packet verification, ticket-key risk, and operational controls.",
  alternates: { canonical },
  openGraph: {
    type: "article",
    url: canonical,
    title: "TLS 1.3 Session Resumption and PQC",
    description:
      "Connection success is not session resumption, PSK selection, or proof of a fresh hybrid key exchange.",
  },
};

function FlowDiagram() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-[#29434D] bg-[#10232D] p-4 md:p-6">
      <figcaption className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#9DB5BE]">Diagram 1 · TLS 1.3 resumption decision</figcaption>
      <svg viewBox="0 0 920 390" role="img" aria-labelledby="flow-title flow-desc" className="h-auto w-full">
        <title id="flow-title">Full handshake and resumed TLS 1.3 handshake modes</title>
        <desc id="flow-desc">A full handshake negotiates a key share and later issues a ticket. On resumption, the server selects a PSK and chooses either PSK with fresh DHE or PSK only.</desc>
        <defs><marker id="flow-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#55D9C4" strokeWidth="1.3"/></marker></defs>
        <rect x="12" y="16" width="896" height="94" rx="12" fill="#173541" stroke="#37616B"/>
        <text x="34" y="43" fill="#55D9C4" fontSize="13" fontWeight="700">PATH A · FULL HANDSHAKE</text>
        <rect x="34" y="57" width="176" height="36" rx="7" fill="#203F4B"/><text x="122" y="80" fill="#F3F8FA" textAnchor="middle" fontSize="13">ClientHello · key_share</text>
        <path d="M214 75 H260" stroke="#55D9C4" strokeWidth="1.6" markerEnd="url(#flow-arrow)"/>
        <rect x="268" y="57" width="202" height="36" rx="7" fill="#203F4B"/><text x="369" y="80" fill="#F3F8FA" textAnchor="middle" fontSize="13">ServerHello · key_share</text>
        <path d="M474 75 H520" stroke="#55D9C4" strokeWidth="1.6" markerEnd="url(#flow-arrow)"/>
        <rect x="528" y="57" width="160" height="36" rx="7" fill="#203F4B"/><text x="608" y="80" fill="#F3F8FA" textAnchor="middle" fontSize="13">Finished</text>
        <path d="M692 75 H738" stroke="#55D9C4" strokeWidth="1.6" markerEnd="url(#flow-arrow)"/>
        <rect x="746" y="57" width="138" height="36" rx="7" fill="#244D50"/><text x="815" y="80" fill="#F3F8FA" textAnchor="middle" fontSize="13">NewSessionTicket</text>
        <rect x="12" y="130" width="896" height="242" rx="12" fill="#142D38" stroke="#37616B"/>
        <text x="34" y="158" fill="#55D9C4" fontSize="13" fontWeight="700">PATH B · RESUMED HANDSHAKE</text>
        <rect x="34" y="174" width="250" height="54" rx="8" fill="#203F4B"/><text x="159" y="196" fill="#F3F8FA" textAnchor="middle" fontSize="13">ClientHello</text><text x="159" y="214" fill="#B7CBD2" textAnchor="middle" fontSize="11">pre_shared_key + modes + optional share</text>
        <path d="M288 201 H338" stroke="#55D9C4" strokeWidth="1.6" markerEnd="url(#flow-arrow)"/>
        <polygon points="400,171 464,201 400,231 336,201" fill="#234653" stroke="#55D9C4"/><text x="400" y="197" fill="#F3F8FA" textAnchor="middle" fontSize="11" fontWeight="700">Server selects</text><text x="400" y="212" fill="#F3F8FA" textAnchor="middle" fontSize="11">PSK mode</text>
        <path d="M464 191 C505 191 500 178 538 178" stroke="#55D9C4" strokeWidth="1.6" fill="none" markerEnd="url(#flow-arrow)"/>
        <path d="M464 211 C505 211 500 292 538 292" stroke="#E6B66D" strokeWidth="1.6" fill="none" markerEnd="url(#flow-arrow)"/>
        <rect x="546" y="146" width="330" height="82" rx="9" fill="#174B4A" stroke="#55D9C4"/>
        <text x="711" y="170" fill="#72E6D2" textAnchor="middle" fontSize="13" fontWeight="700">psk_dhe_ke · mode 1</text>
        <text x="711" y="191" fill="#F3F8FA" textAnchor="middle" fontSize="12">ServerHello: pre_shared_key</text>
        <text x="711" y="208" fill="#F3F8FA" textAnchor="middle" fontSize="12">+ key_share X25519MLKEM768</text>
        <rect x="546" y="254" width="330" height="82" rx="9" fill="#493B2A" stroke="#D7A45D"/>
        <text x="711" y="278" fill="#F0C889" textAnchor="middle" fontSize="13" fontWeight="700">psk_ke · mode 0</text>
        <text x="711" y="299" fill="#F3F8FA" textAnchor="middle" fontSize="12">ServerHello: pre_shared_key</text>
        <text x="711" y="316" fill="#F3F8FA" textAnchor="middle" fontSize="12">No server key_share · no fresh DHE</text>
        <text x="34" y="354" fill="#B7CBD2" fontSize="11">The client offer does not decide the mode. The ServerHello does.</text>
      </svg>
      <p className="mt-3 text-xs leading-relaxed text-[#B7CBD2]">A server key_share is the wire-level discriminator for psk_dhe_ke. For a hybrid result, decode its group as 0x11EC. In psk_ke, RFC 8446 prohibits a server key_share.</p>
    </figure>
  );
}

function VerificationMatrix() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-[#29434D] bg-[#10232D] p-4 md:p-6">
      <figcaption className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#9DB5BE]">Diagram 2 · What each observation establishes</figcaption>
      <svg viewBox="0 0 920 330" role="img" aria-labelledby="matrix-title matrix-desc" className="h-auto w-full">
        <title id="matrix-title">ClientHello and ServerHello evidence matrix</title>
        <desc id="matrix-desc">The client hello can show a hybrid group offer and PSK offer. The server hello proves PSK acceptance and, when present, selected key share group.</desc>
        <rect x="12" y="12" width="440" height="300" rx="12" fill="#173541" stroke="#37616B"/>
        <rect x="468" y="12" width="440" height="300" rx="12" fill="#173541" stroke="#37616B"/>
        <text x="34" y="44" fill="#55D9C4" fontSize="15" fontWeight="700">CLIENTHELLO · OFFER</text>
        <text x="490" y="44" fill="#55D9C4" fontSize="15" fontWeight="700">SERVERHELLO · SELECTION</text>
        <g fill="#F3F8FA" fontSize="13">
          <text x="34" y="82">supported_groups contains 0x11EC</text>
          <text x="34" y="105" fill="#B7CBD2" fontSize="11">Capability / group offer only</text>
          <text x="34" y="143">key_share contains group 0x11EC</text>
          <text x="34" y="166" fill="#B7CBD2" fontSize="11">Client sent a hybrid share</text>
          <text x="34" y="204">pre_shared_key + psk_key_exchange_modes</text>
          <text x="34" y="227" fill="#B7CBD2" fontSize="11">Client offered a PSK and its allowed modes</text>
          <text x="490" y="82">pre_shared_key selected_identity</text>
          <text x="490" y="105" fill="#B7CBD2" fontSize="11">Server accepted an offered PSK</text>
          <text x="490" y="143">key_share group = 0x11EC</text>
          <text x="490" y="166" fill="#B7CBD2" fontSize="11">Server selected fresh hybrid key exchange</text>
          <text x="490" y="204">PSK + key_share in the same ServerHello</text>
          <text x="490" y="227" fill="#72E6D2" fontSize="11">PSK resumption with fresh hybrid DHE</text>
        </g>
        <path d="M34 252 H430" stroke="#37616B"/><path d="M490 252 H886" stroke="#37616B"/>
        <text x="34" y="278" fill="#E6B66D" fontSize="12" fontWeight="700">NOT PROOF OF SELECTION</text>
        <text x="34" y="296" fill="#B7CBD2" fontSize="11">An offer or config flag is not negotiation evidence.</text>
        <text x="490" y="278" fill="#72E6D2" fontSize="12" fontWeight="700">SESSION-LEVEL EVIDENCE</text>
        <text x="490" y="296" fill="#B7CBD2" fontSize="11">Decode the group and correlate with the resumed flow.</text>
      </svg>
    </figure>
  );
}

function WireDiagram() {
  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-[#29434D] bg-[#10232D] p-4 md:p-6">
      <figcaption className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#9DB5BE]">Diagram 3 · Hybrid key-share byte budget</figcaption>
      <svg viewBox="0 0 920 260" role="img" aria-labelledby="wire-title wire-desc" className="h-auto w-full">
        <title id="wire-title">X25519 and X25519MLKEM768 key share sizes</title>
        <desc id="wire-desc">The X25519 client share is 32 bytes. The hybrid client share is 1216 bytes. The server hybrid share is 1120 bytes. A client may pay the larger ClientHello cost even when a PSK-only server does not use a fresh share.</desc>
        <text x="22" y="32" fill="#F3F8FA" fontSize="13" fontWeight="700">CLIENT KEY SHARE · RAW KEY_EXCHANGE</text>
        <text x="22" y="64" fill="#B7CBD2" fontSize="12">X25519</text>
        <rect x="160" y="48" width="24" height="24" rx="4" fill="#6B8791"/><text x="196" y="65" fill="#F3F8FA" fontSize="12">32 B</text>
        <text x="22" y="111" fill="#B7CBD2" fontSize="12">X25519MLKEM768</text>
        <rect x="160" y="95" width="610" height="24" rx="4" fill="#55D9C4"/><text x="782" y="112" fill="#F3F8FA" fontSize="12">1,216 B</text>
        <text x="22" y="160" fill="#F3F8FA" fontSize="13" fontWeight="700">SERVER KEY SHARE · RAW KEY_EXCHANGE</text>
        <text x="22" y="192" fill="#B7CBD2" fontSize="12">X25519MLKEM768</text>
        <rect x="160" y="176" width="562" height="24" rx="4" fill="#D7A45D"/><text x="734" y="193" fill="#F3F8FA" fontSize="12">1,120 B</text>
        <text x="22" y="235" fill="#B7CBD2" fontSize="11">Client share: 1,184 B ML-KEM public key + 32 B X25519. Framing adds more bytes.</text>
      </svg>
      <p className="mt-3 text-xs leading-relaxed text-[#B7CBD2]">If the client sends this hybrid share but the server selects psk_ke, those client bytes were transmitted without a corresponding fresh server key share. This is conditional—not every PSK-only ClientHello carries a hybrid share.</p>
    </figure>
  );
}

function CodeBlock({ children }: { children: string }) {
  return <pre className="my-4 overflow-x-auto rounded-xl border border-[#29434D] bg-[#10232D] p-4 text-[12px] leading-6 text-[#E7F0F2] md:text-[13px]"><code>{children}</code></pre>;
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section id={id} className="scroll-mt-28 border-t border-border pt-9">
    <h2 className="mb-5 text-2xl font-semibold tracking-tight text-dark md:text-3xl">{title}</h2>
    <div className="space-y-4 text-[15px] leading-8 text-slate-600">{children}</div>
  </section>;
}

const toc = [
  ["executive-summary", "Executive summary"],
  ["protocol-mechanics", "Protocol mechanics"],
  ["security-operations", "Security and operations"],
  ["lab-evidence", "Controlled lab evidence"],
  ["verification-guide", "Cross-verification guide"],
  ["remediation", "Remediation and controls"],
  ["evidence-boundary", "Evidence boundary"],
  ["references", "References"],
];

export default function ArticlePage() {
  return (
    <article className="mx-auto max-w-[1440px] px-5 py-12 md:px-8 md:py-16">
      <header className="mb-12 max-w-4xl">
        <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
          <span>Articles</span><span className="text-slate-300">/</span><span>Protocol analysis</span><span className="text-slate-400">· 4 December 2026</span>
        </div>
        <h1 className="mb-6 text-4xl font-semibold leading-[1.12] tracking-tight text-dark md:text-6xl">TLS 1.3 Session Resumption in PQC Migration</h1>
        <p className="mb-6 text-xl leading-relaxed text-slate-600 md:text-2xl">A resumed connection can reuse a PSK without proving that the server performed a fresh hybrid key exchange. The distinction is visible in the ServerHello.</p>
        <div className="flex flex-wrap gap-2 text-xs">
          {["TLS 1.3", "X25519MLKEM768", "0x11EC", "PSK resumption", "Wire measurement"].map((tag) => <span key={tag} className="rounded-full border border-border bg-white px-3 py-1.5 text-slate-600">{tag}</span>)}
        </div>
        <p className="mt-7 text-sm text-slate-500">Ajay Salunkhe · Independent System Architect · Lab and protocol analysis</p>
      </header>

      <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-xl border border-border bg-white p-5">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">On this page</p>
            <nav aria-label="Article contents" className="space-y-3">
              {toc.map(([id, label]) => <a key={id} href={`#${id}`} className="block text-sm text-slate-600 transition hover:text-primary">{label}</a>)}
            </nav>
          </div>
        </aside>

        <div className="min-w-0 max-w-4xl space-y-12">
          <Section id="executive-summary" title="1. Executive summary: the blind spot after the first handshake">
            <p>TLS 1.3 session resumption is a normal production optimization. A client reuses session state established by an earlier handshake. In TLS 1.3, resumption is based on a pre-shared key (PSK), commonly delivered to the client in a NewSessionTicket message.</p>
            <p>The migration blind spot is not that resumption is inherently unsafe. It is that a readiness test often measures only the initial connection and then treats that result as representative of every later connection. A first handshake that selects X25519MLKEM768 does not prove that each resumed connection also contributes fresh hybrid key material.</p>
            <div className="rounded-xl border border-[#B9E7DF] bg-[#F0FBF8] p-5 text-slate-700">
              <p className="mb-2 font-semibold text-dark">The distinctions that must remain separate</p>
              <p>Connection success ≠ session resumption ≠ PSK selection ≠ fresh hybrid key exchange.</p>
              <p className="mt-2">Capability ≠ config ≠ selected group.</p>
              <p className="mt-2 font-semibold text-primary">A label is not a measurement.</p>
            </div>
            <h3 className="pt-2 text-lg font-semibold text-dark">The 80% claim needs a denominator</h3>
            <p>There is no defensible universal figure that says 80% or more of production TLS traffic is resumed. The proportion depends on client behavior, connection pooling, ticket policy, application lifetime, edge topology, and measurement point. An initial-handshake-only test leaves the resumed population unmeasured; it does not establish what percentage that population represents.</p>
            <p>Measure it. For a defined TLS termination point and time window, calculate:</p>
            <CodeBlock>{`Resumption rate = accepted resumed TLS 1.3 handshakes / all completed TLS 1.3 handshakes

Fresh hybrid resumption rate =
  resumed handshakes with ServerHello key_share group 0x11EC
  / all accepted resumed TLS 1.3 handshakes`}</CodeBlock>
            <p>Report the denominator, observation window, traffic point, client mix, and whether the capture covers the edge, origin, or both. Without those fields, a percentage is not an audit result.</p>
            <h3 className="pt-2 text-lg font-semibold text-dark">The compliance illusion</h3>
            <p>A scanner may see 0x11EC in ClientHello supported_groups, or a configuration export may show the group enabled. Both are useful evidence of capability or offer. Neither proves the server selected it. The same problem occurs when a dashboard marks a hostname PQC-ready after observing one successful initial hybrid handshake and never tests resumed sessions.</p>
            <p>For a resumed TLS 1.3 handshake, the evidence chain is: a PSK was offered, the server selected a PSK, the server selected a key-exchange mode, and—if the mode is PSK plus DHE—the ServerHello contains a key_share whose group is decoded as 0x11EC. Each is a separate fact.</p>
          </Section>

          <Section id="protocol-mechanics" title="2. Protocol mechanics: what actually happens on the wire">
            <p>TLS 1.3 defines PSK resumption and the key-exchange mode used with a PSK in RFC 8446. The hybrid group X25519MLKEM768 is specified by RFC 10024 and registered as TLS Supported Group 4588 (0x11EC). It combines ephemeral X25519 with ML-KEM-768.</p>
            <h3 className="pt-2 text-lg font-semibold text-dark">Path 1 · Full handshake</h3>
            <ol className="list-decimal space-y-2 pl-6">
              <li>The client sends ClientHello with supported_versions, supported_groups, and a key_share offer for X25519MLKEM768 (when that is the offered share).</li>
              <li>The server selects the hybrid group and returns ServerHello with a key_share for 0x11EC.</li>
              <li>The endpoints derive handshake secrets from the hybrid shared secret and complete authentication and Finished processing.</li>
              <li>After the handshake, the server may send one or more encrypted NewSessionTicket messages. The ticket enables a later PSK resumption attempt.</li>
            </ol>
            <p>The initial handshake is not itself a resumed handshake. The ticket is issued after the connection's handshake and is used on a later connection.</p>
            <h3 className="pt-2 text-lg font-semibold text-dark">Path 2 · Resumed handshake</h3>
            <p>The client presents a previously obtained ticket as a PSK identity in ClientHello. It also sends psk_key_exchange_modes, which tells the server which PSK modes the client supports. A client that supports PSK with fresh (EC)DHE can include a fresh key_share offer in the same ClientHello. The offer is available for the server to use; it does not force the server to use it.</p>
            <p>The server validates the PSK binder and selects a PSK if acceptable. It must then select one of the modes offered by the client. The two RFC 8446 modes are:</p>
            <div className="overflow-x-auto rounded-xl border border-border bg-white">
              <table className="w-full min-w-[650px] border-collapse text-left text-sm">
                <thead className="bg-slate-50 text-dark"><tr><th className="p-3">Mode</th><th className="p-3">Meaning</th><th className="p-3">ServerHello</th><th className="p-3">Fresh key exchange?</th></tr></thead>
                <tbody className="divide-y divide-border">
                  <tr><td className="p-3 font-semibold text-dark">psk_dhe_ke (1)</td><td className="p-3">PSK + fresh (EC)DHE</td><td className="p-3">pre_shared_key + key_share</td><td className="p-3 font-semibold text-primary">Yes, if group is 0x11EC</td></tr>
                  <tr><td className="p-3 font-semibold text-dark">psk_ke (0)</td><td className="p-3">PSK only</td><td className="p-3">pre_shared_key; no key_share</td><td className="p-3 font-semibold text-amber-700">No</td></tr>
                </tbody>
              </table>
            </div>
            <FlowDiagram />
            <h3 className="pt-2 text-lg font-semibold text-dark">Why both pre_shared_key and key_share can appear in ClientHello</h3>
            <p>They serve different purposes. pre_shared_key offers a resumption identity and binder. key_share offers fresh key-exchange material. psk_key_exchange_modes advertises the client's supported PSK modes. When psk_dhe_ke is offered, the client and server must provide key_share values as specified in RFC 8446. The client may send both a PSK identity and a hybrid share so the server can resume while also contributing a fresh hybrid secret.</p>
            <p>Do not turn this into a universal statement that every client always sends both. The exact ClientHello depends on client implementation, configuration, available session state, and offered modes. Inspect the actual packet.</p>
            <h3 className="pt-2 text-lg font-semibold text-dark">The server's decisive fork</h3>
            <p><strong className="text-dark">psk_dhe_ke:</strong> the server returns a pre_shared_key extension identifying the selected PSK and a key_share extension. If the key_share group is 0x11EC, the resumed connection combines the PSK with a fresh X25519MLKEM768 exchange. This gives the resumed connection a fresh hybrid contribution, with forward-secrecy properties conditional on correct ephemeral-key handling and the hybrid construction's security assumptions.</p>
            <p><strong className="text-dark">psk_ke:</strong> the server returns the selected pre_shared_key extension but MUST NOT send a key_share. A client-side key_share offer does not change this. The resumed handshake uses the PSK without a fresh DHE contribution. In this mode, no fresh hybrid key exchange occurred on that resumed connection.</p>
            <p>The server does not echo psk_key_exchange_modes. For TLS 1.3, the presence or absence of ServerHello key_share identifies the selected mode. If key_share is present, decode its group; a key_share for X25519 is not a hybrid result.</p>
            <VerificationMatrix />
            <p className="text-sm">Protocol nuance: psk_dhe_ke is not automatically post-quantum. It becomes a fresh hybrid resumption only when the ServerHello key_share selects the intended hybrid group, here X25519MLKEM768 (0x11EC).</p>
          </Section>

          <Section id="security-operations" title="3. Security, compliance, and performance implications">
            <h3 className="pt-2 text-lg font-semibold text-dark">3.1 Ticket-key compromise and the resumed-session boundary</h3>
            <p>Stateless session tickets are protected by server-side ticket-protection keys, often called session ticket encryption keys (STEKs). Treat these keys as high-value secrets. Their compromise can allow an attacker with captured tickets to recover the PSK material protected inside those tickets, subject to the implementation's ticket format and protection design.</p>
            <p>For a resumed connection using psk_ke, the traffic secrets are derived without a fresh DHE contribution. If an attacker can recover the resumption PSK and has the relevant handshake transcript, recorded resumed traffic may be exposed. This is the central retrospective exposure that psk_dhe_ke is designed to reduce.</p>
            <p>For psk_dhe_ke, recovering the ticket PSK alone is not sufficient to reconstruct the resumed connection's traffic secrets when the fresh ephemeral DHE contribution remains secret and is properly erased. For X25519MLKEM768, the fresh hybrid contribution relies on the specified ML-KEM/X25519 construction and sound implementation. This does not make ticket-key protection optional: stolen ticket keys can still enable impersonation or unauthorized resumption within the ticket's validity and policy constraints.</p>
            <p>Long ticket lifetimes increase the period during which a stolen ticket or ticket-protection key may remain useful. Rotation, revocation, key distribution, host synchronization, ticket lifetime, and incident response must be designed together.</p>
            <h3 className="pt-2 text-lg font-semibold text-dark">3.2 Silent wire overhead</h3>
            <p>RFC 10024 specifies the raw X25519MLKEM768 client key_exchange value as 1,216 bytes: 1,184 bytes for the ML-KEM-768 encapsulation key plus 32 bytes for X25519. The server share is 1,120 bytes: a 1,088-byte ML-KEM ciphertext plus 32 bytes for X25519. These are raw key_exchange sizes; TLS extension and handshake framing add bytes.</p>
            <WireDiagram />
            <p>If a client includes the 1,216-byte hybrid share in ClientHello but the server selects psk_ke, the client has paid the larger first-flight cost without receiving a fresh server key_share in return. This is a conditional inefficiency, not a property of every PSK-only resumption. A client that does not send a key_share does not pay this share cost.</p>
            <p>The additional bytes do not automatically mean IP fragmentation. Whether the ClientHello crosses a TCP segment or path-MTU boundary depends on the complete ClientHello, TLS record framing, TCP options, MSS, encapsulation, and path. Measure packet sizes and segmentation at the actual edge. Also measure first-flight bytes against the effective initial congestion window; do not infer a latency penalty from key-share size alone.</p>
            <h3 className="pt-2 text-lg font-semibold text-dark">3.3 Audit and telemetry failure</h3>
            <p>A CBOM row that says “hybrid enabled” can conflate library capability, configuration, client offer, and selected group. A SIEM event that records only TLS 1.3 success cannot distinguish a full handshake from PSK resumption. An executive dashboard that counts 0x11EC in ClientHello as a negotiated hybrid session will overstate coverage.</p>
            <p>At minimum, retain the termination hop, TLS version, handshake type, resumption outcome, PSK selected, selected PSK mode, client key-share groups, server key-share group, ticket age/lifetime where available, TLS implementation/version, and evidence source. Keep edge-to-origin legs separate: a CDN's client-facing TLS session says nothing by itself about the origin-facing session.</p>
            <p>0-RTT is a separate control. A resumed PSK handshake that accepts early data has replay considerations; anti-replay policy and application idempotency must be assessed independently of whether the resumed handshake uses psk_dhe_ke.</p>
          </Section>

          <Section id="lab-evidence" title="4. Controlled lab evidence: OpenSSL 4.1.0">
            <p>The session-resumption investigation used a controlled TLS 1.3 client/server setup with OpenSSL 4.1.0. The server was restricted to X25519MLKEM768. The test compared an initial full handshake with a later connection that attempted to reuse the saved session.</p>
            <div className="overflow-x-auto rounded-xl border border-border bg-white">
              <table className="w-full min-w-[690px] border-collapse text-left text-sm">
                <thead className="bg-slate-50 text-dark"><tr><th className="p-3">Observation</th><th className="p-3">Path 1 · Full handshake</th><th className="p-3">Path 2 · Resumed attempt</th></tr></thead>
                <tbody className="divide-y divide-border text-slate-600">
                  <tr><td className="p-3 font-medium text-dark">TLS version</td><td className="p-3">TLS 1.3</td><td className="p-3">TLS 1.3</td></tr>
                  <tr><td className="p-3 font-medium text-dark">Server group policy</td><td className="p-3">Restricted to X25519MLKEM768</td><td className="p-3">Same server restriction</td></tr>
                  <tr><td className="p-3 font-medium text-dark">Session ticket</td><td className="p-3">Ticket issued after handshake</td><td className="p-3">Previously saved session supplied</td></tr>
                  <tr><td className="p-3 font-medium text-dark">Session reuse</td><td className="p-3">Initial full handshake</td><td className="p-3">OpenSSL reported session reused</td></tr>
                  <tr><td className="p-3 font-medium text-dark">ServerHello PSK selection</td><td className="p-3">Not applicable to initial full handshake</td><td className="p-3">Expected for accepted TLS 1.3 PSK resumption; verify packet</td></tr>
                  <tr><td className="p-3 font-medium text-dark">ServerHello key_share group</td><td className="p-3">Expected 0x11EC under the restricted, successful full-handshake setup; retain decoded capture</td><td className="p-3">Must be decoded to distinguish psk_dhe_ke from psk_ke; do not infer from session reuse</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong className="text-dark">What the run establishes:</strong> a session ticket was issued on the full-handshake path, and the later connection reused the saved session. The server's configured group restriction is also part of the test setup.</p>
            <p><strong className="text-dark">What must remain separately evidenced:</strong> the resumed ServerHello's key_share extension and its group value. The run summary available for this publication does not include the raw packet decode or a PCAP artifact showing that extension. Therefore, this article does not claim that the resumed connection selected 0x11EC solely because OpenSSL reported session reuse or because the server was configured for that group.</p>
            <p>This distinction is the point of the experiment. A resumed-session message is evidence of reuse. The ServerHello extension set is evidence of the selected PSK mode and fresh group. Keep the OpenSSL trace, packet capture, configuration, and version output together when publishing a measured result.</p>
            <h3 className="pt-2 text-lg font-semibold text-dark">Expected wire comparison from RFC 8446</h3>
            <div className="overflow-x-auto rounded-xl border border-border bg-white">
              <table className="w-full min-w-[760px] border-collapse text-left text-sm">
                <thead className="bg-slate-50 text-dark"><tr><th className="p-3">Handshake message</th><th className="p-3">Full handshake</th><th className="p-3">Resumed · psk_dhe_ke</th><th className="p-3">Resumed · psk_ke</th></tr></thead>
                <tbody className="divide-y divide-border text-slate-600">
                  <tr><td className="p-3 font-medium text-dark">ClientHello</td><td className="p-3">supported_groups + key_share 0x11EC</td><td className="p-3">pre_shared_key + psk_key_exchange_modes + key_share 0x11EC</td><td className="p-3">pre_shared_key + psk_key_exchange_modes; client key_share may be present but is not used for this mode</td></tr>
                  <tr><td className="p-3 font-medium text-dark">ServerHello</td><td className="p-3">key_share 0x11EC; no selected PSK</td><td className="p-3">pre_shared_key + key_share 0x11EC</td><td className="p-3">pre_shared_key; MUST NOT contain key_share</td></tr>
                  <tr><td className="p-3 font-medium text-dark">Authentication / key schedule</td><td className="p-3">Certificate authentication + fresh hybrid key agreement</td><td className="p-3">PSK + fresh hybrid key agreement; certificate authentication normally omitted</td><td className="p-3">PSK-only key establishment; no fresh DHE contribution</td></tr>
                  <tr><td className="p-3 font-medium text-dark">NewSessionTicket</td><td className="p-3">May be issued after handshake</td><td className="p-3">May be issued after handshake</td><td className="p-3">May be issued after handshake</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm">This matrix is specification-derived. It is not a claim that every listed extension was independently decoded in the OpenSSL 4.1.0 run. For the current lab result, the measured observations and the required follow-up packet evidence are intentionally separated.</p>
          </Section>

          <Section id="verification-guide" title="5. Step-by-step cross-verification guide">
            <h3 className="pt-2 text-lg font-semibold text-dark">5.1 Record the implementation and configuration</h3>
            <p>Start by recording the binary actually used, its build options, provider availability, and supported groups. Do not assume the command-line binary and the TLS terminator use the same OpenSSL build.</p>
            <CodeBlock>{`openssl version -a
openssl list -providers
openssl list -tls-groups | grep -i -E 'X25519|MLKEM'`}</CodeBlock>
            <p>For a controlled local server, use a certificate and key suitable for the test environment. Restrict the server and client to the same hybrid group so the experiment has a known negotiation scope:</p>
            <CodeBlock>{`openssl s_server \\
  -accept 4433 \\
  -cert server.crt -key server.key \\
  -tls1_3 \\
  -groups X25519MLKEM768 \\
  -num_tickets 2 \\
  -www -state -trace -msg`}</CodeBlock>
            <p>Do not add <code className="rounded bg-slate-100 px-1.5 py-0.5 text-dark">-allow_no_dhe_kex</code> to a server when the objective is to require a DHE contribution. OpenSSL documents that option as allowing a non-(EC)DHE key-exchange mode on resumption.</p>
            <h3 className="pt-2 text-lg font-semibold text-dark">5.2 Save a session from the full handshake</h3>
            <p>Connect with the hybrid group, save the session, and allow the server's post-handshake NewSessionTicket to arrive before closing the connection. For an interactive test, wait for the ticket/handshake output and then close the client cleanly.</p>
            <CodeBlock>{`openssl s_client \\
  -connect 127.0.0.1:4433 \\
  -servername localhost \\
  -tls1_3 \\
  -groups X25519MLKEM768 \\
  -sess_out full-session.pem \\
  -state -trace -msg -prexit`}</CodeBlock>
            <p>For a public endpoint, substitute its host and port, use the correct SNI name, and ensure that the endpoint supports this standardized group. A successful connection to a server that does not support 0x11EC is not a hybrid test.</p>
            <h3 className="pt-2 text-lg font-semibold text-dark">5.3 Attempt resumption using the saved session</h3>
            <CodeBlock>{`openssl s_client \\
  -connect 127.0.0.1:4433 \\
  -servername localhost \\
  -tls1_3 \\
  -groups X25519MLKEM768 \\
  -sess_in full-session.pem \\
  -sess_out resumed-session.pem \\
  -state -trace -msg -prexit`}</CodeBlock>
            <p>Confirm that OpenSSL reports the session as reused. That confirms resumption, not the key-exchange mode. Then inspect the ServerHello in the trace or packet capture. A resumed handshake is psk_dhe_ke only if ServerHello contains both the selected pre_shared_key and a key_share. For a hybrid result, that server key_share must decode to group 0x11EC.</p>
            <p>Repeat the test enough times to account for ticket rotation, single-use policy, server pools, and resumption rejection. Preserve each run separately; do not treat a fallback full handshake as a successful resumed sample.</p>
            <h3 className="pt-2 text-lg font-semibold text-dark">5.4 Wireshark display filters</h3>
            <p>These filters isolate the relevant TLS handshake messages. TLS 1.3 ClientHello and ServerHello are visible in a normal packet capture; later handshake messages are encrypted after ServerHello.</p>
            <CodeBlock>{`# All ClientHello messages
tls.handshake.type == 1

# ClientHello with a pre_shared_key extension (type 41)
tls.handshake.type == 1 && tls.handshake.extension.type == 41

# ClientHello advertising psk_key_exchange_modes (type 45)
tls.handshake.type == 1 && tls.handshake.extension.type == 45

# ClientHello carrying a key_share extension (type 51)
tls.handshake.type == 1 && tls.handshake.extension.type == 51

# ClientHello hybrid share group
tls.handshake.type == 1 &&
  tls.handshake.extensions_key_share_group == 0x11ec

# ServerHello selecting a PSK (pre_shared_key, type 41)
tls.handshake.type == 2 && tls.handshake.extension.type == 41

# ServerHello containing a key_share extension (type 51)
tls.handshake.type == 2 && tls.handshake.extension.type == 51

# ServerHello containing both PSK selection and key_share
tls.handshake.type == 2 &&
  tls.handshake.extension.type == 41 &&
  tls.handshake.extension.type == 51

# Hybrid group value in a key_share
tls.handshake.type == 2 &&
  tls.handshake.extensions_key_share_group == 0x11ec`}</CodeBlock>
            <p>In the packet details pane, expand ServerHello → Extensions → pre_shared_key and key_share. Confirm selected_identity, then confirm the key_share group is X25519MLKEM768 (0x11EC). A filter hit is a locator; the decoded packet fields are the evidence.</p>
            <h3 className="pt-2 text-lg font-semibold text-dark">5.5 tshark extraction</h3>
            <CodeBlock>{`tshark -r resumption.pcapng \\
  -Y 'tls.handshake.type == 2 && tls.handshake.extension.type == 41 && tls.handshake.extension.type == 51' \\
  -T fields \\
  -e frame.number -e ip.src -e ip.dst \\
  -e tls.handshake.extensions_key_share_group \\
  -e tls.handshake.extensions.psk.identity.selected`}</CodeBlock>
            <p>Field availability and naming can vary by Wireshark release. Check the installed dissector before automating extraction:</p>
            <CodeBlock>{`tshark -G fields | grep -E 'tls.handshake.(extension.type|extensions_key_share_group|extensions.psk.identity.selected)'`}</CodeBlock>
            <h3 className="pt-2 text-lg font-semibold text-dark">5.6 Production telemetry and TLS termination points</h3>
            <ul className="list-disc space-y-2 pl-6">
              <li><strong className="text-dark">Envoy:</strong> record the downstream and upstream TLS sessions independently. Its TLS context exposes session-ticket key configuration and key rotation; do not assume the ticket-key configuration alone proves the selected PSK mode. Capture ServerHello or instrument the TLS library to export the selected key-share group.</li>
              <li><strong className="text-dark">Nginx:</strong> record the exact Nginx build and linked OpenSSL version. Review ssl_session_tickets, ssl_session_ticket_key, ssl_session_cache, and ssl_session_timeout. These directives manage ticket/cache behavior; they are not a portable switch that proves psk_dhe_ke was selected.</li>
              <li><strong className="text-dark">F5 BIG-IP:</strong> verify the exact BIG-IP release, Client SSL and Server SSL profiles, ticket/session settings, and whether the device is terminating or proxying each TLS leg. Feature support and controls are release-specific.</li>
              <li><strong className="text-dark">CDNs:</strong> treat browser-to-edge and edge-to-origin as separate TLS connections. Obtain the negotiated group and resumption telemetry from the edge provider where available; independently measure the origin connection.</li>
              <li><strong className="text-dark">Zeek:</strong> with the SSL extended logging policy loaded, inspect psk_key_exchange_modes, client_key_share_groups, and server_key_share_group. These fields help separate client offers from the server's selected group. Correlate missing fields with packet capture and Zeek version/policy coverage.</li>
            </ul>
            <p>Do not assume that every product's standard log schema exposes the selected PSK mode. Where it does not, use packet-level evidence at the termination point or add implementation instrumentation.</p>
          </Section>

          <Section id="remediation" title="6. Remediation and architectural controls">
            <h3 className="pt-2 text-lg font-semibold text-dark">6.1 Require PSK plus fresh DHE where resumption is allowed</h3>
            <p>In OpenSSL, PSK-only TLS 1.3 resumption is controlled by SSL_OP_ALLOW_NO_DHE_KEX. OpenSSL's default server behavior does not enable this option. Do not enable the CLI option <code className="rounded bg-slate-100 px-1.5 py-0.5 text-dark">-allow_no_dhe_kex</code>; do not enable PreferNoDHEKEX. In applications that manage SSL_CTX options directly, explicitly clear both options as a defensive configuration assertion:</p>
            <CodeBlock>{`SSL_CTX_clear_options(ctx,
    SSL_OP_ALLOW_NO_DHE_KEX |
    SSL_OP_PREFER_NO_DHE_KEX);

/* Configure the intended supported group list. */
if (SSL_CTX_set1_groups_list(ctx, "X25519MLKEM768") != 1) {
    /* Fail closed: record configuration error and do not serve. */
}`}</CodeBlock>
            <p>Use this only after confirming the constants and API behavior in the exact OpenSSL release being built. Validate the runtime option state, confirm the negotiated group on the initial handshake, then repeat the resumption test and inspect ServerHello. A group list is not a substitute for checking the selected key_share.</p>
            <h3 className="pt-2 text-lg font-semibold text-dark">6.2 TLS terminators need implementation-specific controls</h3>
            <p>There is no single cross-vendor configuration directive that means “force psk_dhe_ke” on every TLS stack. Envoy, Nginx, F5, and CDN products may use different TLS libraries, expose different controls, and evolve their behavior across releases. If a terminator does not expose a supported way to prohibit PSK-only resumption, the safe options are to use a documented implementation-level control, disable resumption on that hop where policy requires it, or select a stack that provides the required behavior. Do not claim enforcement until a packet test confirms it.</p>
            <h3 className="pt-2 text-lg font-semibold text-dark">6.3 Ticket protection and rotation</h3>
            <ul className="list-disc space-y-2 pl-6">
              <li>Generate ticket keys with a cryptographically secure random generator; never use a committed key or a key copied into source control.</li>
              <li>Keep ticket-protection keys at least as strongly protected as TLS private keys. Restrict access, audit reads, and define emergency rotation.</li>
              <li>Set ticket lifetimes to the shortest operationally acceptable interval. Rotate keys on a documented schedule and invalidate compromised keys promptly.</li>
              <li>For clustered terminators, distribute keys securely and test rotation overlap, host restarts, failover, and cross-node resumption.</li>
              <li>Use product-specific rotation guidance. For example, Envoy's documentation recommends rotating configured ticket keys at least daily and preferably hourly; do not assume that cadence applies unchanged to every implementation.</li>
            </ul>
            <h3 className="pt-2 text-lg font-semibold text-dark">6.4 Report initial and resumed PQC metrics separately</h3>
            <p>Do not publish one undifferentiated “hybrid TLS percentage”. At minimum, report:</p>
            <div className="overflow-x-auto rounded-xl border border-border bg-white">
              <table className="w-full min-w-[650px] border-collapse text-left text-sm">
                <thead className="bg-slate-50 text-dark"><tr><th className="p-3">Metric</th><th className="p-3">Numerator</th><th className="p-3">Denominator</th></tr></thead>
                <tbody className="divide-y divide-border text-slate-600">
                  <tr><td className="p-3 font-medium text-dark">Initial hybrid selection rate</td><td className="p-3">Full handshakes with ServerHello key_share 0x11EC</td><td className="p-3">All completed initial full TLS 1.3 handshakes</td></tr>
                  <tr><td className="p-3 font-medium text-dark">PSK resumption rate</td><td className="p-3">Accepted resumed TLS 1.3 handshakes</td><td className="p-3">All completed TLS 1.3 handshakes</td></tr>
                  <tr><td className="p-3 font-medium text-dark">Fresh hybrid resumption rate</td><td className="p-3">Resumed handshakes with ServerHello key_share 0x11EC</td><td className="p-3">All accepted resumed TLS 1.3 handshakes</td></tr>
                  <tr><td className="p-3 font-medium text-dark">PSK-only resumption rate</td><td className="p-3">Resumed handshakes with PSK and no ServerHello key_share</td><td className="p-3">All accepted resumed TLS 1.3 handshakes</td></tr>
                </tbody>
              </table>
            </div>
            <p>Keep attempted resumption, accepted resumption, rejected ticket, and fallback full handshake as separate outcomes. Record the observation point and stack version. Never silently remove failed or unobserved sessions from the denominator.</p>
          </Section>

          <Section id="evidence-boundary" title="7. Evidence boundary">
            <div className="overflow-x-auto rounded-xl border border-border bg-white">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead className="bg-slate-50 text-dark"><tr><th className="p-3">Classification</th><th className="p-3">What belongs in this article</th><th className="p-3">Boundary</th></tr></thead>
                <tbody className="divide-y divide-border text-slate-600">
                  <tr><td className="p-3 font-semibold text-primary">Measured</td><td className="p-3">OpenSSL 4.1.0 controlled run: TLS 1.3, server group restriction, ticket issuance, and resumed-session reuse as recorded in the lab notes.</td><td className="p-3">No raw session-resumption PCAP or decoded ServerHello extension set is included in the available publication evidence. Therefore the resumed selected group is not asserted here.</td></tr>
                  <tr><td className="p-3 font-semibold text-dark">Specification-derived</td><td className="p-3">RFC 8446 PSK modes and ServerHello signaling; RFC 10024 group codepoint and hybrid share lengths.</td><td className="p-3">These are protocol requirements and encoded sizes, not measurements from every implementation.</td></tr>
                  <tr><td className="p-3 font-semibold text-amber-700">Operational guidance</td><td className="p-3">Ticket-key rotation, telemetry fields, cross-hop validation, and audit reporting.</td><td className="p-3">Validate against the exact TLS library, product release, deployment topology, and policy.</td></tr>
                </tbody>
              </table>
            </div>
            <p>Behavior can differ across OpenSSL, BoringSSL, wolfSSL, Schannel, and appliance or CDN implementations. Differences may include default PSK modes, available controls, ticket handling, logging, supported hybrid groups, and what a packet analyzer can decode. RFC requirements remain the protocol baseline; implementation behavior must be measured on the deployed binary and termination path.</p>
            <p>The public hybrid key-exchange measurement repository contains a separate controlled comparison of X25519 and X25519MLKEM768. Its committed experiment snapshot identifies OpenSSL 3.5.9. Do not merge those figures into the OpenSSL 4.1.0 session-resumption run; they are different experiment records and have different scopes.</p>
            <div className="rounded-xl border border-border bg-slate-50 p-5">
              <p className="mb-2 font-semibold text-dark">The audit conclusion</p>
              <p>A resumed TLS 1.3 connection is not proof of a fresh hybrid key exchange. Prove PSK selection, prove the selected key-exchange mode, and prove the ServerHello key_share group. If the packet evidence is missing, record the result as unknown—not PQC-selected.</p>
            </div>
          </Section>

          <Section id="references" title="8. Primary references and implementation documentation">
            <ol className="list-decimal space-y-3 pl-6 text-sm leading-7">
              <li><a className="font-medium text-primary underline" href="https://www.rfc-editor.org/rfc/rfc8446.html" target="_blank" rel="noreferrer">RFC 8446 · The Transport Layer Security (TLS) Protocol Version 1.3</a> — especially Sections 2.2, 4.1.3, 4.2.8, 4.2.9, and 4.2.11.</li>
              <li><a className="font-medium text-primary underline" href="https://www.rfc-editor.org/rfc/rfc10024.html" target="_blank" rel="noreferrer">RFC 10024 · Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3</a> — X25519MLKEM768 codepoint and key-share sizes.</li>
              <li><a className="font-medium text-primary underline" href="https://www.iana.org/assignments/tls-parameters/tls-parameters.xhtml#tls-supported-groups" target="_blank" rel="noreferrer">IANA · TLS Supported Groups registry</a> — 0x11EC registration.</li>
              <li><a className="font-medium text-primary underline" href="https://docs.openssl.org/4.1/man1/openssl-s_client/" target="_blank" rel="noreferrer">OpenSSL 4.1 · s_client</a> — session input/output and handshake diagnostics.</li>
              <li><a className="font-medium text-primary underline" href="https://docs.openssl.org/4.1/man1/openssl-s_server/" target="_blank" rel="noreferrer">OpenSSL 4.1 · s_server</a> — server-side TLS test controls.</li>
              <li><a className="font-medium text-primary underline" href="https://docs.openssl.org/master/man3/SSL_CONF_cmd/" target="_blank" rel="noreferrer">OpenSSL · SSL_CONF_cmd</a> — AllowNoDHEKEX and PreferNoDHEKEX semantics.</li>
              <li><a className="font-medium text-primary underline" href="https://www.wireshark.org/docs/dfref/t/tls.html" target="_blank" rel="noreferrer">Wireshark · TLS display-filter reference</a> — TLS handshake and key-share fields.</li>
              <li><a className="font-medium text-primary underline" href="https://www.envoyproxy.io/docs/envoy/latest/api-v3/extensions/transport_sockets/tls/v3/common.proto" target="_blank" rel="noreferrer">Envoy · Common TLS configuration</a> — session ticket key handling and rotation.</li>
              <li><a className="font-medium text-primary underline" href="https://nginx.org/en/docs/http/ngx_http_ssl_module.html" target="_blank" rel="noreferrer">Nginx · ngx_http_ssl_module</a> — session tickets, ticket keys, cache, and timeout directives.</li>
              <li><a className="font-medium text-primary underline" href="https://docs.zeek.org/en/current/scripts/base/protocols/ssl/main.zeek.html" target="_blank" rel="noreferrer">Zeek · SSL log fields</a> — client PSK modes and client/server key-share group fields.</li>
            </ol>
          </Section>

          <div className="border-t border-border pt-7">
            <p className="mb-4 text-sm leading-7 text-slate-500">Independent lab and architecture note. The conclusions are bounded by the protocol specifications, the stated OpenSSL run, and the evidence identified above. This is not a compliance certificate or a claim about every production TLS deployment.</p>
            <div className="flex flex-wrap gap-5 text-sm font-medium">
              <Link href="/articles" className="text-primary hover:underline">All articles →</Link>
              <Link href="/insights" className="text-primary hover:underline">Related insights →</Link>
              <a href="https://github.com/ajaysalunkhe2026-netizen/pqc-hybrid-kex-measurement-lab" target="_blank" rel="noreferrer" className="text-primary hover:underline">Measurement lab repository ↗</a>
              <Link href="/contact" className="text-primary hover:underline">Discuss a system context →</Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
