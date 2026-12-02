import type { Metadata } from "next";
import Link from "next/link";
import { ArticleShell } from "@/components/insights/ArticleShell";

export const metadata: Metadata = {
  title: "TLS 1.3 Hybrid PQC Key Exchange — Local Measurement Report",
  description:
    "A reproducible local TLS 1.3 comparison of X25519 and X25519MLKEM768 using OpenSSL 3.5.9, tcpdump and tshark. Results, methodology and limitations.",
  alternates: { canonical: "/insights/tls13-hybrid-kex-measurement" },
  openGraph: {
    type: "article",
    url: "https://www.ajaysalunkhe.com/insights/tls13-hybrid-kex-measurement",
    title: "Measuring the Network Impact of Hybrid PQC Key Exchange in TLS 1.3",
    description:
      "30 measured trials per configuration. Connection-level TCP payload, directional results and explicit evidence boundaries.",
  },
};

const repo =
  "https://github.com/ajaysalunkhe2026-netizen/pqc-hybrid-kex-measurement-lab";
const report = `${repo}/blob/main/results/reports/experiment-report.md`;
const linkedin =
  "https://www.linkedin.com/posts/ajay-salunkhe-pqc_postquantumcryptography-pqc-tls13-ugcPost-7533852458666774529-SlLB/";

export default function Page() {
  return (
    <ArticleShell
      canonicalPath="/insights/tls13-hybrid-kex-measurement"
      title="Measuring the Network Impact of Hybrid PQC Key Exchange in TLS 1.3"
      intro="A controlled local experiment comparing classical X25519 with hybrid X25519MLKEM768 in TLS 1.3. The goal was to measure what the captured connection showed—not to infer production impact from a protocol label."
    >
      <section>
        <div className="flex flex-wrap gap-2 mb-5 text-xs font-medium">
          <span className="rounded-full bg-primary-light text-primary px-3 py-1">Local experimental measurement</span>
          <span className="rounded-full bg-slate-100 text-slate-700 px-3 py-1">Completed 1 December 2026</span>
          <span className="rounded-full bg-slate-100 text-slate-700 px-3 py-1">TLS 1.3</span>
        </div>
        <h2 className="text-2xl font-semibold text-dark mb-3">Research question</h2>
        <p>Under the same controlled localhost setup, how do X25519 and X25519MLKEM768 compare in connection success, captured TCP payload, packet counts and OpenSSL client-process elapsed time?</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-dark mb-3">Experiment setup</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            ["Protocol", "TLS 1.3"],
            ["Cryptographic groups", "X25519 vs X25519MLKEM768"],
            ["TLS implementation", "OpenSSL 3.5.9, source build"],
            ["Environment", "Ubuntu 24.04 in Docker"],
            ["Capture and analysis", "tcpdump + tshark"],
            ["Network path", "Localhost loopback"],
            ["Endpoints", "OpenSSL s_server / s_client"],
            ["Certificate", "Local self-signed test certificate"],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-border bg-white p-4">
              <p className="text-xs uppercase tracking-wide text-muted mb-1">{label}</p>
              <p className="font-medium text-dark">{value}</p>
            </div>
          ))}
        </div>
        <p className="mt-4">Each configuration used 3 warm-up trials, excluded from analysis, followed by 30 measured trials.</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-dark mb-3">Measured results</h2>
        <p className="mb-4">Mean captured connection-level TCP payload per measured connection:</p>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-muted">
              <tr><th className="p-3">Metric</th><th className="p-3">X25519</th><th className="p-3">X25519MLKEM768</th></tr>
            </thead>
            <tbody className="divide-y divide-border">
              <tr><td className="p-3">Successful TLS trials</td><td className="p-3">30/30</td><td className="p-3">30/30</td></tr>
              <tr><td className="p-3">Successful PCAP measurements</td><td className="p-3">30/30</td><td className="p-3">30/30</td></tr>
              <tr><td className="p-3">Client → Server TCP payload</td><td className="p-3">346 B</td><td className="p-3">1,522 B</td></tr>
              <tr><td className="p-3">Server → Client TCP payload</td><td className="p-3">1,899 B</td><td className="p-3">2,987 B</td></tr>
              <tr className="font-semibold text-dark bg-slate-50"><td className="p-3">Total captured TCP payload</td><td className="p-3">2,245 B</td><td className="p-3">4,509 B</td></tr>
              <tr><td className="p-3">Mean PCAP frames</td><td className="p-3">16.00</td><td className="p-3">15.97</td></tr>
              <tr><td className="p-3">Reported TCP dump drops</td><td className="p-3">0</td><td className="p-3">0</td></tr>
            </tbody>
          </table>
        </div>
        <div className="grid sm:grid-cols-3 gap-3 mt-5">
          <div className="rounded-xl border border-border bg-white p-4"><p className="text-xs text-muted mb-1">Absolute difference</p><p className="text-2xl font-semibold text-dark">+2,264 B</p></div>
          <div className="rounded-xl border border-border bg-white p-4"><p className="text-xs text-muted mb-1">Relative difference</p><p className="text-2xl font-semibold text-dark">+100.85%</p></div>
          <div className="rounded-xl border border-border bg-white p-4"><p className="text-xs text-muted mb-1">Observed ratio</p><p className="text-2xl font-semibold text-dark">2.008×</p></div>
        </div>
        <p className="mt-4">Directional change: client-to-server payload increased by 1,176 B (+339.88%); server-to-client payload increased by 1,088 B (+57.29%). These are measurements at the TCP payload layer for the captured connections.</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-dark mb-3">Timing: what the experiment did—and did not—show</h2>
        <p>Mean OpenSSL <code>s_client</code> process elapsed time was 59.56 ms for X25519 and 59.20 ms for X25519MLKEM768. This timer covers the client process, not only the TLS handshake. The small observed difference is not evidence that either group is faster.</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-dark mb-3">Interpretation and evidence boundary</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>The hybrid configuration produced about 2.008× the mean captured TCP payload in this specific localhost experiment.</li>
          <li>Both configurations completed 30/30 measured TLS trials and 30/30 PCAP measurements, with zero reported capture drops.</li>
          <li>The byte counts cover the captured TCP connection. They are not isolated TLS handshake-message or TLS-record byte counts.</li>
          <li>The result does not establish that the entire increase is caused by the ML-KEM key share.</li>
          <li>Localhost, this OpenSSL build, the capture point and the test certificate limit generalisation.</li>
          <li>This is not an internet-wide scan, a production benchmark, or a universal PQC performance claim.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-dark mb-3">What comes next</h2>
        <p>The next measurement step is TLS handshake-message-level attribution: separately identify ClientHello, ServerHello, certificate-related messages and other handshake data, then reconcile handshake bytes, TLS record bytes and TCP payload bytes. That will help locate where the additional captured bytes originate.</p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-dark mb-3">Reproduce and inspect the evidence</h2>
        <p>The public repository contains the Docker-based lab, pinned OpenSSL build, experiment configurations, runner and analyzer, trial CSV/JSONL records, analysis outputs, methodology and limitations.</p>
        <div className="flex flex-wrap gap-3 mt-5">
          <a href={repo} target="_blank" rel="noreferrer" className="inline-flex rounded-lg bg-primary text-white px-5 py-3 text-sm font-medium hover:bg-primary-hover">View GitHub repository ↗</a>
          <a href={report} target="_blank" rel="noreferrer" className="inline-flex rounded-lg border border-border bg-white px-5 py-3 text-sm font-medium">Read full experiment report ↗</a>
          <a href={linkedin} target="_blank" rel="noreferrer" className="inline-flex rounded-lg border border-border bg-white px-5 py-3 text-sm font-medium">Read LinkedIn post ↗</a>
        </div>
      </section>

      <section>
        <blockquote className="border-l-4 border-primary pl-5 text-lg font-medium text-dark">
          Lab view. The label is not the measurement. The measurement is limited to the evidence collected.
        </blockquote>
        <p className="mt-4 text-sm text-muted">Independent research note by Ajay Salunkhe. Results are reported with their experimental scope and limitations.</p>
        <Link href="/insights" className="inline-block mt-5 text-sm text-primary font-medium hover:underline">← Back to all insights</Link>
      </section>
    </ArticleShell>
  );
}
