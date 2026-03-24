import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

export default function PortfolioHero() {
  return (
    <section className="section-padding pt-16 md:pt-20">
      <Container>
        <SectionTitle
          eyebrow="Portfolio"
          title="Cada proyecto puede sentirse como una portada"
          description="Organizamos el trabajo por categorías y piezas destacadas para que el visitante navegue con claridad y perciba una dirección visual coherente."
        />
      </Container>
    </section>
  );
}
