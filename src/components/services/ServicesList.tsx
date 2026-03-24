import { services } from "@/data/services";

export default function ServicesList() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {services.map((service) => (
        <article key={service.title} className="glass-panel p-6">
          <p className="section-eyebrow">{service.highlight}</p>
          <h3 className="text-2xl font-semibold text-white">{service.title}</h3>
          <p className="mt-4 text-sm leading-7 text-white/68">
            {service.description}
          </p>

          <ul className="mt-5 space-y-2">
            {service.deliverables.map((deliverable) => (
              <li key={deliverable} className="text-sm text-white/74">
                • {deliverable}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
