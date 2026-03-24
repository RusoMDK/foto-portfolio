import type { Metadata } from "next";

import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import PortfolioHero from "@/components/portfolio/PortfolioHero";
import Container from "@/components/ui/Container";
import { portfolioItems } from "@/data/portfolio";
import { createPageTitle } from "@/lib/metadata";

export const metadata: Metadata = {
  title: createPageTitle("Portfolio"),
};

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHero />

      <section className="section-padding pt-0">
        <Container>
          <PortfolioGrid items={portfolioItems} />
        </Container>
      </section>
    </>
  );
}
