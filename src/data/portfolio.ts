import { PortfolioItem } from "@/types";

export const portfolioItems: PortfolioItem[] = [
  {
    slug: "retrato-editorial-lucia",
    title: "Retrato editorial · Lucía",
    category: "Retratos",
    year: "2026",
    location: "Miami, FL",
    summary:
      "Una sesión íntima y cinematográfica pensada para construir una identidad visual elegante, moderna y con mucha presencia.",
    overview:
      "Este proyecto representa cómo una sesión de retrato puede ir más allá de verse bonita y convertirse en una pieza de branding personal. La dirección visual busca equilibrio entre sofisticación, cercanía y fuerza editorial.",
    challenge:
      "Construir una identidad visual coherente sin depender de demasiados elementos externos, dejando que el gesto, la luz y el encuadre cargaran la narrativa.",
    approach:
      "Se planteó una línea visual limpia con enfoque en expresión, ritmo y textura. La idea fue mantener cada imagen dentro de una misma familia estética para que el resultado se sintiera como una mini campaña.",
    mood: ["Luz suave", "Editorial limpio", "Textura cinematográfica"],
    tags: ["Editorial", "Retrato", "Branding personal"],
    deliverables: ["Dirección creativa", "Selección premium", "Edición fina"],
    gallery: [
      {
        id: "lucia-01",
        title: "Frame 01",
        note: "Close portrait con atmósfera íntima.",
        ratio: "portrait",
        accent: "rose",
      },
      {
        id: "lucia-02",
        title: "Frame 02",
        note: "Plano medio con composición editorial.",
        ratio: "square",
        accent: "violet",
      },
      {
        id: "lucia-03",
        title: "Frame 03",
        note: "Serie de apoyo para identidad visual.",
        ratio: "landscape",
        accent: "amber",
      },
      {
        id: "lucia-04",
        title: "Frame 04",
        note: "Detalle expresivo para narrativa.",
        ratio: "square",
        accent: "cyan",
      },
    ],
    accent: "rose",
    featured: true,
  },
  {
    slug: "boda-maria-daniel",
    title: "Boda · María & Daniel",
    category: "Eventos",
    year: "2026",
    location: "Fort Lauderdale, FL",
    summary:
      "Cobertura emocional de ceremonia y celebración, mezclando instantes auténticos con composición editorial.",
    overview:
      "La intención de esta cobertura es mostrar cómo un evento puede presentarse con sensibilidad documental sin perder impacto visual. La historia se arma desde los gestos pequeños hasta los momentos más potentes del día.",
    challenge:
      "Mantener una narrativa fluida en un entorno vivo y cambiante, capturando emoción real sin interrumpir el ritmo natural de la celebración.",
    approach:
      "Se trabajó desde observación, anticipación y composición, buscando que cada bloque del evento respirara autenticidad y al mismo tiempo conservara un acabado refinado.",
    mood: ["Documental", "Emocional", "Elegancia natural"],
    tags: ["Wedding", "Storytelling", "Documental"],
    deliverables: ["Cobertura completa", "Galería online", "Entrega curada"],
    gallery: [
      {
        id: "boda-01",
        title: "Frame 01",
        note: "Ceremonia con foco en emoción y entorno.",
        ratio: "landscape",
        accent: "amber",
      },
      {
        id: "boda-02",
        title: "Frame 02",
        note: "Retrato de pareja con energía editorial.",
        ratio: "portrait",
        accent: "rose",
      },
      {
        id: "boda-03",
        title: "Frame 03",
        note: "Detalle de manos, vestido y atmósfera.",
        ratio: "square",
        accent: "violet",
      },
      {
        id: "boda-04",
        title: "Frame 04",
        note: "Celebración final con lectura más amplia.",
        ratio: "landscape",
        accent: "cyan",
      },
    ],
    accent: "amber",
    featured: true,
  },
  {
    slug: "campana-nocturna-atelier",
    title: "Campaña nocturna · Atelier",
    category: "Moda",
    year: "2026",
    location: "Downtown Miami",
    summary:
      "Serie visual con iluminación dramática y enfoque de marca para una campaña de moda con carácter urbano.",
    overview:
      "Proyecto conceptual orientado a moda y branding, pensado para mostrar cómo una marca puede comunicar actitud, sofisticación y tensión visual desde una campaña compacta.",
    challenge:
      "Crear imágenes con personalidad fuerte sin perder legibilidad comercial ni coherencia entre piezas.",
    approach:
      "Se definió un tratamiento de contraste alto, fondos oscuros y puntos de luz controlados para construir una campaña nocturna con presencia de marca.",
    mood: ["Contraste alto", "Urbano", "Dirección de arte"],
    tags: ["Moda", "Campaña", "Dirección de arte"],
    deliverables: ["Moodboard", "Producción visual", "Retoque editorial"],
    gallery: [
      {
        id: "atelier-01",
        title: "Frame 01",
        note: "Portada visual con energía urbana.",
        ratio: "portrait",
        accent: "violet",
      },
      {
        id: "atelier-02",
        title: "Frame 02",
        note: "Lookbook con composición limpia.",
        ratio: "square",
        accent: "amber",
      },
      {
        id: "atelier-03",
        title: "Frame 03",
        note: "Toma ancla para campaña digital.",
        ratio: "landscape",
        accent: "rose",
      },
      {
        id: "atelier-04",
        title: "Frame 04",
        note: "Detalle de styling y textura.",
        ratio: "square",
        accent: "cyan",
      },
    ],
    accent: "violet",
    featured: true,
  },
  {
    slug: "producto-cafe-altura",
    title: "Producto · Café Altura",
    category: "Producto",
    year: "2026",
    location: "Studio Set",
    summary:
      "Fotografía comercial para resaltar textura, empaque y personalidad de marca en una línea de café artesanal.",
    overview:
      "Una propuesta pensada para mostrar cómo la fotografía de producto también puede sentirse aspiracional y con identidad, no solo descriptiva.",
    challenge:
      "Transmitir sabor, textura y diferenciación visual sin contar todavía con un universo de marca muy desarrollado.",
    approach:
      "Se optó por una construcción visual cálida, enfocada en materialidad, empaque y composición comercial adaptable a web y redes.",
    mood: ["Comercial", "Textura", "Calidez"],
    tags: ["Producto", "Comercial", "E-commerce"],
    deliverables: ["Fotos para web", "Assets para redes", "Entrega optimizada"],
    gallery: [
      {
        id: "cafe-01",
        title: "Frame 01",
        note: "Hero shot para cabecera o anuncio.",
        ratio: "landscape",
        accent: "amber",
      },
      {
        id: "cafe-02",
        title: "Frame 02",
        note: "Producto aislado con lectura limpia.",
        ratio: "square",
        accent: "cyan",
      },
      {
        id: "cafe-03",
        title: "Frame 03",
        note: "Close-up de empaque y grano.",
        ratio: "portrait",
        accent: "rose",
      },
      {
        id: "cafe-04",
        title: "Frame 04",
        note: "Composición para redes y catálogo.",
        ratio: "square",
        accent: "violet",
      },
    ],
    accent: "cyan",
  },
];
