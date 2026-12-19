import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PQC Migration Engineering Hub",
  description:
    "Client-side reference for NIST ML-KEM and ML-DSA parameter sizes, with explicit limits: it does not measure live TLS handshakes or infer network fragmentation risk.",
  alternates: { canonical: "/pqc-migration" },
  openGraph: {
    title: "PQC Migration Engineering Hub | Ajay Salunkhe",
    description:
      "Review PQC algorithm parameter sizes and understand the evidence required for real network-risk assessment.",
    url: "https://www.ajaysalunkhe.com/pqc-migration",
  },
};

export default function PQCMigrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
