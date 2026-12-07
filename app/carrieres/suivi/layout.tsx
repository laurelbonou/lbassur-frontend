import { Metadata } from "next";

/**
 * Formulaire utilitaire réservé aux candidats déjà munis d'un code de suivi :
 * aucun intérêt en résultat de recherche. On le laisse explorable mais hors de l'index.
 */
export const metadata: Metadata = {
  title: "Suivre ma candidature",
  description:
    "Consultez l'avancement de votre candidature chez LBASSUR à l'aide de votre code de suivi et de votre adresse e-mail.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/carrieres/suivi" },
};

export default function SuiviLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
