import type { Metadata } from "next";
import { INSURERS } from "@/lib/data";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL && process.env.NEXT_PUBLIC_API_URL.length > 0
    ? process.env.NEXT_PUBLIC_API_URL
    : "https://lbassur-backend.onrender.com/api/v1";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fallback = INSURERS.find((i) => i.slug === slug);
  let name = fallback?.name;
  let description = fallback?.description;

  try {
    const res = await fetch(`${API_BASE_URL}/insurers/${encodeURIComponent(slug)}`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const insurer = await res.json();
      if (insurer?.name) name = insurer.name;
      if (insurer?.description) description = insurer.description;
    }
  } catch {
    // Fallback sur les donnees statiques ou le slug si le backend dort.
  }

  return {
    title: name ? `${name} — Assureur partenaire` : "Compagnie d'assurance partenaire",
    description:
      description ||
      "Découvrez les offres, garanties et coordonnées de cette compagnie d'assurance partenaire de LBASSUR au Bénin.",
    alternates: { canonical: `/assureur/${slug}` },
  };
}

export default function AssureurLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
