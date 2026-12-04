import type {Metadata} from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Ajay Salunkhe | Independent PQC Migration Architecture",
  description:
    "Ajay Salunkhe is a systems architect focused on practical post-quantum cryptography migration, TLS 1.3 hybrid key agreement, cryptographic inventory, and evidence-led architecture review.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Ajay Salunkhe | Independent PQC Migration Architecture",
    description:
      "Independent lab and architecture perspective on practical PQC migration, measurement, cryptographic inventory, and operational constraints.",
    url: "/about",
    type: "profile",
  },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-5 md:px-8 py-14">
      <header className="max-w-3xl mb-12">
        <p className="text-sm text-primary font-medium mb-4">About</p>
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-dark mb-6">
          Independent lab and architecture review.
        </h1>
        <p className="text-lg text-muted leading-relaxed">
          I’m Ajay Salunkhe, a systems architect focused on practical
          post-quantum cryptography (PQC) migration. I approach migration from
          a measurement and architecture perspective, not as a product vendor.
          My work examines TLS 1.3 hybrid key agreement, evidence of the group
          actually selected, and cryptographic inventories that make owners,
          unknowns, and coverage gaps visible. I treat Track A (key agreement)
          and Track B (certificates and signatures) as separate migration clocks.
        </p>
      </header>

      <div className="max-w-3xl space-y-10 text-muted leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-dark mb-3">
            Relevant experience &amp; approach
          </h2>
          <p className="mb-4">
            The work focuses on how cryptographic changes behave in real
            systems—not only how they appear in configuration, product labels,
            or assessment dashboards. This includes hybrid TLS 1.3 groups such
            as X25519MLKEM768 and related groups, negotiation behaviour,
            handshake and wire-size constraints, interoperability, fallback,
            and the effects of middleboxes and network paths.
          </p>
          <p className="mb-4">
            Cryptographic inventory is treated as an ownership and evidence
            problem: identify algorithms and dependencies, record accountable
            owners, preserve explicit unknown rows, and state where scan
            coverage ends. Certificate chains, trust stores, and signature
            migration are assessed separately under Track B.
          </p>
          <p>
            The lab principle is straightforward:{" "}
            <strong className="text-dark">
              capability ≠ configuration ≠ selected group.
            </strong>{" "}
            Support for a group does not prove it was offered or negotiated.
            Findings remain bounded by the tested implementation and version,
            configuration, network path, test conditions, and capture point.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-dark mb-3">
            What this work covers
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>TLS 1.3 hybrid key agreement and selected-group measurement.</li>
            <li>
              Cryptographic inventory with owners, explicit unknown rows, and
              scan coverage gaps.
            </li>
            <li>
              Certificate, trust-store, and digital-signature migration under
              Track B.
            </li>
            <li>
              Operational constraints: wire size, fragmentation, fallback,
              compatibility, and middleboxes.
            </li>
            <li>
              Reproducible testing and architecture decisions tied to stated
              evidence boundaries.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-dark mb-3">
            Evidence discipline
          </h2>
          <p className="mb-4">
            <strong className="text-dark">A label is not a measurement.</strong>{" "}
            Findings are classified so that observations are not confused with
            reasoning or examples:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4">
            <li>
              <strong className="text-dark">Measured:</strong> directly
              observed in a defined test, capture, or system.
            </li>
            <li>
              <strong className="text-dark">Specification-derived:</strong>{" "}
              reasoned from published standards and protocol specifications.
            </li>
            <li>
              <strong className="text-dark">Illustrative:</strong> examples
              used to explain a method or possible outcome, not reported as
              test results.
            </li>
          </ul>
          <p>
            Scans and dashboards can inform an assessment, but they do not
            establish estate-wide readiness by themselves. Coverage, visibility,
            ownership, and unknowns must be understood before drawing
            conclusions. Limitations are stated alongside findings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-dark mb-3">
            What I do not do
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Sell a migration product or scanner.</li>
            <li>
              Claim readiness from incomplete scans, labels, or dashboards.
            </li>
            <li>
              Present proxies or wrappers as a completed migration of the
              underlying systems.
            </li>
            <li>
              Promise fixed timelines, performance outcomes, or universal
              compatibility.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-dark mb-3">
            A system-level perspective
          </h2>
          <p>
            PQC migration is a system architecture problem, not an exercise in
            algorithm shopping. Protocol negotiation, application dependencies,
            certificates, trust stores, network paths, operational ownership,
            and compatibility all matter. The aim is to make findings
            reproducible, limitations visible, and decisions traceable to
            evidence.
          </p>
        </section>

        <section className="border-t border-border pt-6">
          For technical discussion, architecture review, or reproducible PQC
          migration experiments, I welcome conversations grounded in a
          specific system, implementation, or evidence question. See the{" "}
          <Link href="/approach" className="text-primary hover:underline">
            approach
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="text-primary hover:underline">
            contact page
          </Link>
          .
        </section>
      </div>
    </div>
  );
}
