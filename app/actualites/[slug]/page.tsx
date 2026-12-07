import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ACTUALITES, getArticleBySlug } from "@/lib/actualites";
import { ArrowLeft, ArrowRight, BookOpen, Calendar } from "lucide-react";

export function generateStaticParams() {
  return ACTUALITES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article introuvable" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/actualites/${article.slug}` },
    openGraph: {
      title: `${article.title} | LBASSUR`,
      description: article.excerpt,
      url: `https://www.lbassur.bj/actualites/${article.slug}`,
      type: "article",
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const autresArticles = ACTUALITES.filter((a) => a.slug !== article.slug);

  return (
    <main className="bg-black min-h-screen text-white">
      <Navbar />

      <article className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <Link
            href="/actualites"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            Toutes nos actualités
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-widest text-gray-400 font-bold mb-6">
            <span className="bg-blue-500 text-white px-3 py-1 rounded-md text-[10px]">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={14} />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen size={14} />
              {article.readTime}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold font-oswald uppercase tracking-tight mb-8 leading-tight">
            {article.title}
          </h1>

          <p className="text-lg text-gray-300 font-light leading-relaxed mb-10 border-l-2 border-blue-500 pl-6">
            {article.excerpt}
          </p>

          <div className="h-72 md:h-96 rounded-2xl overflow-hidden border border-white/10 mb-12">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6 text-gray-300 font-light leading-relaxed text-base md:text-lg">
            {article.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-16 p-8 md:p-10 bg-zinc-950 border border-white/10 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold font-oswald uppercase mb-2">
                Comparez les meilleures offres au Bénin
              </h2>
              <p className="text-sm text-gray-400 font-light">
                Simulez votre tarif en ligne ou demandez conseil à un courtier LBASSUR.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/simulation"
                className="bg-white text-black px-6 py-3 text-xs font-bold uppercase tracking-widest rounded-md hover:bg-gray-200 transition-colors"
              >
                Simuler mon tarif
              </Link>
              <Link
                href="/compare"
                className="border border-white/20 text-white px-6 py-3 text-xs font-bold uppercase tracking-widest rounded-md hover:border-white/50 transition-colors"
              >
                Voir les offres
              </Link>
            </div>
          </div>
        </div>
      </article>

      <section className="py-16 px-6 border-t border-white/10 bg-zinc-950/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-xl font-bold font-oswald uppercase mb-8">
            À lire également
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {autresArticles.map((autre) => (
              <Link
                key={autre.slug}
                href={`/actualites/${autre.slug}`}
                className="border border-white/10 p-6 rounded-xl hover:border-white/30 transition-colors group"
              >
                <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 block mb-2">
                  {autre.category} · {autre.date}
                </span>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {autre.title}
                </h3>
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 group-hover:text-white">
                  Lire l&apos;article <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
