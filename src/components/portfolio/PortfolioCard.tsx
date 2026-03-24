import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PortfolioItem } from "@/types";

const accentMap = {
  amber:
    "from-amber-300/35 via-[#151515] to-orange-500/25",
  cyan:
    "from-cyan-300/35 via-[#151515] to-sky-600/25",
  rose:
    "from-rose-300/35 via-[#151515] to-fuchsia-600/25",
  violet:
    "from-violet-300/35 via-[#151515] to-indigo-600/25",
};

interface PortfolioCardProps {
  item: PortfolioItem;
}

export default function PortfolioCard({ item }: PortfolioCardProps) {
  return (
    <Link
      href={`/portfolio/${item.slug}`}
      className="group block overflow-hidden rounded-[28px] border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/7"
    >
      <div
        className={`aspect-[4/5] bg-gradient-to-br ${accentMap[item.accent]} p-5`}
      >
        <div className="flex h-full flex-col justify-between rounded-[22px] border border-white/10 bg-black/30 p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                {item.category}
              </p>
              <h3 className="mt-3 font-display text-3xl leading-tight text-white">
                {item.title}
              </h3>
            </div>

            <span className="rounded-full border border-white/10 bg-white/8 p-2 text-white/70 transition group-hover:text-white">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          <div>
            <p className="text-sm leading-7 text-white/72">{item.summary}</p>

            <div className="mt-5 flex flex-wrap gap-2">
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
        </div>
      </div>

      <div className="flex items-center justify-between px-5 py-4 text-sm text-white/58">
        <span>{item.location}</span>
        <span>{item.year}</span>
      </div>
    </Link>
  );
}
