import Container from "@/components/ui/Container";

export default function AboutHero() {
  return (
    <section className="section-padding pt-16 md:pt-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="section-eyebrow">Sobre el fotógrafo</p>
            <h1 className="font-display text-5xl leading-none font-semibold text-white md:text-6xl">
              Luz, narrativa y criterio para contar algo real.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
              Esta sección debe humanizar al artista, mostrar su visión y explicar
              por qué su trabajo no es solo técnica: es una forma de traducir identidad,
              emoción y estilo en imágenes con intención.
            </p>
          </div>

          <div className="glass-panel p-8">
            <p className="section-eyebrow">Statement</p>
            <p className="font-display text-3xl leading-tight text-white">
              “No busco solo capturar cómo se ve algo. Me interesa mostrar cómo se siente.”
            </p>
            <p className="mt-5 text-sm leading-7 text-white/65">
              Aquí luego podemos poner una foto del fotógrafo trabajando, su historia,
              su enfoque y los tipos de proyectos que mejor representan su arte.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
