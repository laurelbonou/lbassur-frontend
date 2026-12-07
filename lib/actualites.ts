export interface ArticleActualite {
  slug: string;
  title: string;
  category: string;
  date: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  image: string;
  paragraphs: string[];
}

export const ACTUALITES: ArticleActualite[] = [
  {
    slug: "digitalisation-sante",
    title: "Comment la digitalisation transforme l'assurance santé au Bénin.",
    category: "Innovation",
    date: "12 Juin 2026",
    publishedAt: "2026-06-12",
    readTime: "4 min",
    excerpt:
      "Avec le développement des plateformes digitales comme Itoju, la souscription et le suivi des soins deviennent plus simples, plus rapides et plus transparents pour les assurés et les entreprises au Bénin.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1600&auto=format&fit=crop",
    paragraphs: [
      "Pendant longtemps, souscrire à une assurance santé ou obtenir la prise en charge d'une consultation impliquait de nombreux déplacements, des dossiers papier et des délais d'attente importants. La digitalisation du courtage en assurances transforme aujourd'hui cette expérience au Bénin.",
      "Grâce à des solutions comme Itoju by LBASSUR, les particuliers, les familles et les PME peuvent désormais comparer leurs garanties, vérifier l'éligibilité de leurs droits en temps réel et accéder à un réseau de prestataires de soins partenaires sans friction administrative.",
      "Pour les entreprises béninoises, la dématérialisation apporte aussi une meilleure maîtrise des budgets santé : suivi des consommations, reporting clair et accompagnement réactif en cas de sinistre ou d'hospitalisation.",
      "En tant que courtier indépendant, LBASSUR accompagne cette transition en sélectionnant des couvertures adaptées aux réalités locales et en défendant les intérêts des assurés à chaque étape de la vie du contrat.",
    ],
  },
  {
    slug: "garanties-entreprises",
    title: "Les 3 garanties indispensables face aux nouveaux risques en 2026.",
    category: "Entreprises",
    date: "28 Mai 2026",
    publishedAt: "2026-05-28",
    readTime: "5 min",
    excerpt:
      "Découvrez pourquoi une revue annuelle de vos engagements contractuels et trois garanties clés peuvent protéger durablement votre entreprise face aux aléas opérationnels et réglementaires.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop",
    paragraphs: [
      "L'environnement économique béninois évolue rapidement, exposant les PME et grandes entreprises à des risques souvent sous-estimés : interruptions d'activité, incidents informatiques, sinistres matériels ou mise en cause de la responsabilité civile professionnelle.",
      "1. La Multirisque Professionnelle et la Perte d'Exploitation : au-delà de la réparation des locaux ou des machines après un incendie ou un dégât des eaux, la perte d'exploitation permet de maintenir la trésorerie le temps de reprendre l'activité.",
      "2. La Responsabilité Civile Exploitation et Professionnelle : un dommage causé à un client, un fournisseur ou un tiers dans le cadre d'une prestation peut mettre en péril l'équilibre financier d'une société. Une RC bien calibrée couvre ces conséquences.",
      "3. La couverture Flotte Automobile et Marchandises Transportées : pour toute entreprise disposant de véhicules ou dépendant de la logistique, regrouper ses véhicules en contrat flotte et sécuriser les flux réduit les coûts tout en supprimant les trous de garantie.",
      "Un audit annuel de vos polices d'assurance avec un courtier indépendant comme LBASSUR permet d'ajuster les plafonds, d'éviter les doublons de cotisation et de vérifier que chaque contrat correspond à votre activité réelle.",
    ],
  },
  {
    slug: "courtier-annee",
    title: "LBASSUR accompagne particuliers et entreprises avec indépendance au Bénin.",
    category: "Distinction",
    date: "10 Mai 2026",
    publishedAt: "2026-05-10",
    readTime: "3 min",
    excerpt:
      "Implanté à Cotonou depuis 2021, LBASSUR renforce son accompagnement en Afrique de l'Ouest avec un comparateur transparent, la souscription en ligne et un suivi dédié des sinistres.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop",
    paragraphs: [
      "Depuis sa création à Cotonou en 2021, LBASSUR s'est donné une mission claire : rendre l'assurance lisible, juste et accessible à tous au Bénin, qu'il s'agisse d'un conducteur particulier, d'une famille ou d'une entreprise.",
      "Contrairement à un intermédiaire lié à une seule compagnie, un courtier travaille exclusivement dans l'intérêt de l'assuré. Nous comparons objectivement les offres des principales compagnies du marché (SanlamAllianz, NSIA, SUNU, L'Africaine des Assurances, AFG, NOBILA, CIF Vie, GAB) pour retenir le meilleur rapport garanties/prix.",
      "Avec notre simulateur automobile, notre comparateur multi-branches et notre parcours de souscription 100 % digital, vous obtenez une cotation claire en quelques minutes et bénéficiez d'un interlocuteur unique lors de l'indemnisation d'un sinistre.",
      "Notre ambition demeure intacte : s'assurer juste, et non juste s'assurer.",
    ],
  },
];

export function getArticleBySlug(slug: string): ArticleActualite | undefined {
  return ACTUALITES.find((a) => a.slug === slug);
}
