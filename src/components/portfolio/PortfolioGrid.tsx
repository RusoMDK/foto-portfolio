import PortfolioCard from "@/components/portfolio/PortfolioCard";
import { PortfolioItem } from "@/types";

interface PortfolioGridProps {
  items: PortfolioItem[];
}

export default function PortfolioGrid({ items }: PortfolioGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <PortfolioCard key={item.slug} item={item} />
      ))}
    </div>
  );
}
