import SectionTitle from "@/components/ui/SectionTitle";
import Container from "@/components/ui/Container";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import { portfolioItems } from "@/data/portfolio";

export default function FeaturedWork() {
  const featuredItems = portfolioItems.filter((item) => item.featured);

  return (
    <section className="section-padding">
      <Container>
        <SectionTitle
          eyebrow="Selección destacada"
          title="Proyectos pensados para enamorar al cliente correcto"
          description="Una muestra curada de cómo podrían presentarse sesiones, campañas y coberturas dentro del portfolio."
        />

        <div className="mt-12">
          <PortfolioGrid items={featuredItems} />
        </div>
      </Container>
    </section>
  );
}
