import { MockGalleryItem } from "@/types";

const accentMap = {
  amber: "from-amber-300/35 via-[#171717] to-orange-500/20",
  cyan: "from-cyan-300/35 via-[#171717] to-sky-600/20",
  rose: "from-rose-300/35 via-[#171717] to-fuchsia-600/20",
  violet: "from-violet-300/35 via-[#171717] to-indigo-600/20",
};

const ratioMap = {
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  landscape: "aspect-[16/10]",
};

interface MockGalleryProps {
  items: MockGalleryItem[];
}

export default function MockGallery({ items }: MockGalleryProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((item) => (
        <article
          key={item.id}
          className={`overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br ${
            accentMap[item.accent]
          } p-4`}
        >
          <div
            className={`${
              ratioMap[item.ratio ?? "square"]
            } flex h-full flex-col justify-between rounded-[22px] border border-white/10 bg-black/30 p-5`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-white/45">
                  Placeholder visual
                </p>
                <h3 className="mt-2 font-display text-3xl text-white">
                  {item.title}
                </h3>
              </div>

              <span className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-white/60">
                Mock
              </span>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-4 text-sm text-white/35">
                Aquí irá una foto real cuando tengamos acceso a la sesión final.
              </div>

              <p className="text-sm leading-7 text-white/72">{item.note}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
