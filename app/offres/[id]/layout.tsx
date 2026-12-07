import type { Metadata } from "next";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL && process.env.NEXT_PUBLIC_API_URL.length > 0
    ? process.env.NEXT_PUBLIC_API_URL
    : "https://lbassur-backend.onrender.com/api/v1";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  let title = "Détail de l'offre d'assurance";
  let description =
    "Consultez les garanties, exclusions, franchise et prime annuelle de cette offre d'assurance sélectionnée par LBASSUR au Bénin.";

  try {
    const res = await fetch(`${API_BASE_URL}/offers/${encodeURIComponent(id)}`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const offer = await res.json();
      if (offer && !Array.isArray(offer) && offer.insuranceTypeLabel) {
        const insurerName = offer.insurer?.name ? ` — ${offer.insurer.name}` : "";
        title = `${offer.insuranceTypeLabel}${insurerName}`;
        description = `Prime annuelle ${Number(offer.premium || 0).toLocaleString("fr-FR")} FCFA. Comparez les garanties et souscrivez en ligne avec LBASSUR.`;
      }
    }
  } catch {
    // Fallback generique si le backend met trop de temps a repondre.
  }

  return {
    title,
    description,
    alternates: { canonical: `/offres/${id}` },
  };
}

export default function OffreLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
