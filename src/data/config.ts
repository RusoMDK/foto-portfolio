// src/data/config.ts

export const siteConfig = {
  // --- INFORMACIÓN DEL DUEÑO ---
  owner: {
    name: "Luisma",
    lastName: "Visuals",
    role: "Director Creativo & Fotógrafo",
    bioTitle: "Capturando la esencia de lo extraordinario.",
    bioDescription:
      "Mi enfoque combina la precisión de la fotografía de moda con la verdad del fotoperiodismo. No solo entrego imágenes; construyo el legado visual de tus momentos más importantes.",
    image: "/images/owner/profile.jpg", // Foto del dueño
    stats: [
      { label: "Historias", value: "150+" },
      { label: "Experiencia", value: "8 años" },
      { label: "Países", value: "12" },
    ],
  },

  // --- CONTENIDO DE LAS LANDINGS ---
  pages: {
    quinces: {
      hero: {
        title: "Tu esencia.",
        subtitle: "Tu legado.",
        description:
          "El retrato cinematográfico de tu juventud, diseñado con elegancia editorial.",
        image: "/images/home/quinces-story.jpg",
      },
      story: {
        title: "Más que una fiesta,",
        italic: "una transición.",
        description:
          "Capturamos la dualidad de este momento: la inocencia que se despide y la mujer que comienza a brillar.",
        image: "/images/home/quinces-entry-01.jpg",
      },
      // Aquí puedes seguir añadiendo el resto (bento, experience, etc)
    },

    bodas: {
      hero: {
        title: "Historias de amor",
        subtitle: "en alta costura.",
        description:
          "Documentamos tu día más importante con una mirada solemne y atemporal.",
        image: "/images/home/bodas-story.jpg",
      },
      story: {
        title: "El arte de",
        italic: "estar presente.",
        description:
          "Cazamos los suspiros, las manos que se buscan y las promesas que no necesitan palabras.",
        image: "/images/home/bodas-entry-01.jpg",
      },
    },

    cumpleanos: {
      hero: {
        title: "El ritmo",
        subtitle: "de tu noche.",
        description:
          "Fiestas vivas, momentos espontáneos y escenas llenas de energía real.",
        image: "/images/home/cumpleanos-story.jpg",
      },
      // ... etc
    },
  },
};
