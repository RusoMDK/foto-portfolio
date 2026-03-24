# 📸 Luisma Visuals | Premium Editorial Portfolio Engine

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Motion](https://img.shields.io/badge/Motion-React-ff0055?style=for-the-badge&logo=framer)

> **"Eternizando momentos con intención artística."** > Una plataforma de portfolio cinematográfico de alto rendimiento diseñada específicamente para fotógrafos de bodas, quinces y eventos premium.

---

## ✨ La Propuesta de Valor

Este no es un sitio web estático tradicional. Es un **Engine de Contenidos** diseñado con una estética editorial de revista de moda, enfocado en la conversión y en la experiencia de usuario inmersiva (_scrollytelling_).

### 💎 Pilares del Proyecto

- **Diseño Editorial de Lujo:** Layouts asimétricos, tipografías serif elegantes y espacios negativos calculados para elevar la marca personal del artista.
- **Experiencia Inmersiva:** Uso avanzado de `Motion` para crear transiciones de parallax, zooms cinematográficos y líneas de tiempo dinámicas.
- **Data-Driven Architecture:** Sistema centralizado de configuración (`config.ts`) que permite cambiar todo el contenido del sitio en segundos sin tocar la lógica de los componentes.
- **Performance Radical:** Optimización agresiva de imágenes mediante `next/image`, logrando tiempos de carga instantáneos y una nitidez visual de cristal.

---

## 🛠️ Tech Stack (The Core)

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/) - Rendimiento y SEO de última generación.
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/) - Código robusto, tipado y escalable.
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/) - Diseño responsivo y utilitario de alta velocidad.
- **Animaciones:** [Motion for React](https://motion.dev/) - La librería estándar de oro para micro-interacciones premium.
- **Iconografía:** [Lucide React](https://lucide.dev/) - Iconos vectoriales limpios y minimalistas.

---

## 🧠 Arquitectura de Datos (The Brain)

El proyecto utiliza una arquitectura de **Configuración Centralizada**. Toda la información relevante se gestiona desde un único punto de verdad:

```typescript
// Localizado en src/data/config.ts
export const siteConfig = {
  owner: { ... },      // Información del perfil y bio
  pages: {             // Contenido dinámico de las landings
    bodas: { ... },
    quinces: { ... },
    cumpleanos: { ... }
  }
}
```
