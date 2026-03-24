import type { Metadata } from "next";
import { notFound } from "next/navigation";

import MockGallery from "@/components/portfolio/MockGallery";
import Container from "@/components/ui/Container";
import { portfolioItems } from "@/data/portfolio";
import { createPageTitle } from "@/lib/metadata";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const accentMap = {
  amber: "from-amber-300/35 via-[#151515] to-orange-500/25",
  cyan: "from-cyan-300/35 via-[#151515] to-sky-600/25",
  rose: "from-rose-300/35 via-[#151515] to-fuchsia-600/25",
  violet: "from-violet-300/35 via-[#151515] to-indigo-600/25",
};

export function generateStaticParams() {
  return portfolioItems.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = portfolioItems.find((entry) => entry.slug === slug);

  if (!item) {
    return {
      title: createPageTitle("Proyecto"),
    };
  }

  return {
    title: createPageTitle(item.title),
    description: item.summary,
  };
}

export default async function PortfolioDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = portfolioItems.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <section className="section-padding pt-16 md:pt-20">
      <Container>
        <div
          className={`rounded-[32px] border border-white/10 bg-gradient-to-br ${accentMap[item.accent]} p-5`}
        >
          <div className="rounded-[26px] border border-white/10 bg-black/30 p-8 md:p-10">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
              <div>
                <p className="section-eyebrow">{item.category}</p>
                <h1 className="font-display max-w-4xl text-5xl leading-none font-semibold text-white md:text-6xl">
                  {item.title}
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-white/72">
                  {item.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass-panel p-6">
                <p className="section-eyebrow">Dirección visual</p>
                <h2 className="font-display text-3xl text-white">
                  Una narrativa pensada para sentirse consistente incluso antes
                  de tener las fotos finales.
                </h2>

                <div className="mt-6 grid gap-3">
                  {item.mood.map((mood) => (
                    <div
                      key={mood}
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/72"
                    >
                      {mood}
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-white/10 pt-6 text-sm text-white/55">
                  <p>{item.location}</p>
                  <p className="mt-1">{item.year}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <article className="glass-panel p-6">
                <p className="section-eyebrow">Overview</p>
                <p className="text-sm leading-7 text-white/72">
                  {item.overview}
                </p>
              </article>

              <article className="glass-panel p-6">
                <p className="section-eyebrow">Reto creativo</p>
                <p className="text-sm leading-7 text-white/72">
                  {item.challenge}
                </p>
              </article>

              <article className="glass-panel p-6">
                <p className="section-eyebrow">Enfoque</p>
                <p className="text-sm leading-7 text-white/72">
                  {item.approach}
                </p>
              </article>
            </div>

            <div className="mt-12">
              <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="section-eyebrow">Galería conceptual</p>
                  <h2 className="font-display text-4xl text-white">
                    Layout listo para reemplazar por imágenes reales
                  </h2>
                </div>

                <p className="max-w-xl text-sm leading-7 text-white/55">
                  Por ahora usamos placeholders premium para mantener ritmo
                  visual y dejar la estructura lista para cuando lleguen las
                  fotos finales.
                </p>
              </div>

              <MockGallery items={item.gallery} />
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="glass-panel p-6">
                <p className="section-eyebrow">Entregables</p>
                <ul className="space-y-3">
                  {item.deliverables.map((deliverable) => (
                    <li key={deliverable} className="text-sm text-white/74">
                      • {deliverable}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel p-6">
                <p className="section-eyebrow">Próximo upgrade</p>
                <p className="text-sm leading-7 text-white/72">
                  En cuanto tengamos assets reales, aquí podemos montar una
                  galería con `next/image`, composiciones editoriales, layout
                  masonry y piezas hero específicas por proyecto sin tocar la
                  arquitectura.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
