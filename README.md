# 📸 Luisma Visuals | Premium Editorial Portfolio Engine

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Motion](https://img.shields.io/badge/Motion-React-ff0055?style=for-the-badge&logo=framer)

> **"Eternizando momentos con intención artística."**
> Una plataforma de portfolio cinematográfico de alto rendimiento diseñada específicamente para fotógrafos de bodas, quinces y eventos premium.

---

## ✨ La Propuesta de Valor

Este no es un sitio web estático tradicional. Es un **Engine de Contenidos** diseñado con una estética editorial de revista de moda, enfocado en la conversión y en la experiencia de usuario inmersiva mediante técnicas avanzadas de _scrollytelling_.

### 💎 Pilares del Proyecto

- **Diseño Editorial de Lujo:** Layouts asimétricos, tipografías serif elegantes y espacios negativos calculados para elevar la percepción de marca.
- **Experiencia Inmersiva:** Uso avanzado de `Motion` para transiciones de parallax, zooms cinematográficos y líneas de tiempo narrativas que guían al usuario.
- **Data-Driven Architecture:** Sistema centralizado de configuración (`src/data/config.ts`) que permite cambiar todo el contenido del sitio (textos e imágenes) en segundos sin tocar la lógica de los componentes.
- **Performance Radical:** Optimización agresiva de imágenes mediante el motor de Next.js, logrando nitidez máxima sin sacrificar la velocidad de carga.

---

## 🛠️ Tech Stack (The Core)

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
- **Estilos:** [Tailwind CSS](https://tailwindcss.com/)
- **Animaciones:** [Motion for React](https://motion.dev/)
- **Iconografía:** [Lucide React](https://lucide.dev/)

---

## 🧠 Arquitectura de Datos (The Brain)

El proyecto utiliza una arquitectura de **Configuración Centralizada**. Toda la información relevante se gestiona desde un único punto de verdad, facilitando la entrega de la web como un producto "llave en mano" para clientes:

```typescript
// Localizado en src/data/config.ts
export const siteConfig = {
  owner: {
    name: "Luisma",
    role: "Director Creativo",
    bio: "..."
  },
  pages: {
    bodas: { hero: {...}, story: {...}, bento: {...} },
    quinces: { hero: {...}, story: {...}, bento: {...} },
    cumpleanos: { hero: {...}, story: {...}, bento: {...} }
  }
}
```

---

## 📂 Estructura del Proyecto

```text
src/
├── app/              # Rutas y Layouts (App Router)
│   └── (site)/       # Grupo de rutas con layout compartido (Navbar/Footer)
├── components/       # Componentes atómicos y por secciones
│   ├── bodas/        # Secciones específicas de Bodas
│   ├── quinces/      # Secciones específicas de Quinces
│   ├── cumpleanos/   # Secciones específicas de Eventos
│   ├── layout/       # Navbar, Footer y contenedores globales
│   └── shared/       # Componentes reutilizables (CTA, Testimonials)
├── data/             # El "Cerebro" de la aplicación (config.ts)
├── lib/              # Utilidades, constantes y metadata
└── styles/           # Configuraciones de Tailwind y CSS Global
```

---

## 🚀 Instalación y Desarrollo

1.  **Instalar dependencias:**

    ```bash
    pnpm install
    ```

2.  **Correr el servidor local:**

    ```bash
    pnpm dev
    ```

3.  **Build para producción:**
    ```bash
    pnpm build
    ```

---

## ✉️ Contacto & Colaboración

Desarrollado con intención artística por **Luis Ma**.  
Si eres programador y quieres colaborar, o si eres fotógrafo y buscas una plataforma similar, no dudes en contactarme.

---

© 2026 Luisma Visuals · Diseñado para contar historias con luz.
