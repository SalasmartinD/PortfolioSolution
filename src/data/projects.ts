import type { Project } from "@/types/project";

// Para agregar, editar o borrar un proyecto, tocá esta lista. Se muestran en este orden.
// github_url vacío = "Repositorio privado". image_url: ruta dentro de public/, o null.
// Productos de la empresa donde trabajo. No son proyectos propios: "contribution" aclara mi parte.
export const workProjects: Project[] = [
  {
    id: 101,
    title: "TopTiendas",
    short_description:
      "Plataforma de comercio electrónico donde cada comercio crea su tienda con link propio, personaliza su diseño y gestiona productos, promociones, stock y pedidos. Todos los productos se publican además en un marketplace común que les da más visibilidad.",
    contribution:
      "Desarrollo de funcionalidades centrales desde antes del lanzamiento, en todo su ciclo: propuesta, análisis de viabilidad, implementación y documentación.",
    technologies: "React, TypeScript, PostgreSQL",
    github_url: "",
    live_demo_url: "https://toptiendas.app",
    in_production: true,
    image_url: "/proyectos/toptiendas.jpg",
  },
  {
    id: 102,
    title: "Shanghai Express",
    short_description:
      "Sistema de delivery de comida con múltiples sucursales: envío calculado según la ubicación del cliente, pedidos en un tablero kanban en cada local, avisos por email en cada cambio de estado, permisos por rol y panel de superadministración con métricas de ventas.",
    contribution:
      "Desarrollo de funcionalidades centrales desde antes del lanzamiento, en todo su ciclo: propuesta, análisis de viabilidad, implementación y documentación.",
    technologies: "React, TypeScript, PostgreSQL",
    github_url: "",
    live_demo_url: "https://comidachina.com.ar",
    in_production: true,
    image_url: "/proyectos/shanghai-express.jpg",
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "Plataforma Web para Concesionaria de Vehículos",
    short_description:
      "Aplicación web para exponer y reservar vehículos en stock, con un asistente virtual con inteligencia artificial para consultar disponibilidad, optimizada para buscadores (SEO).",
    technologies: "Next.js, React, TypeScript, Supabase, Tailwind CSS",
    github_url: "https://github.com/SalasmartinD/ProyectoAranguri",
    live_demo_url: "https://proyecto-aranguri.vercel.app",
    image_url: "/proyectos/concesionaria.jpg",
  },
  {
    id: 2,
    title: "Buscaminas C/SDL2",
    short_description:
      "Recreación del clásico juego utilizando lenguaje C puro. Implementación de algoritmos de recursividad para el despeje de celdas y manejo de texturas y fuentes con la librería SDL2.",
    technologies: "C, SDL2, SDL_ttf, Algoritmos",
    github_url: "https://github.com/SalasmartinD/Buscaminas",
    live_demo_url: null,
    image_url: "/proyectos/buscaminas.svg",
  },
  {
    id: 3,
    title: "Portafolio Médico",
    short_description:
      "Sitio web personal para una estudiante de Bioimágenes, con su formación, habilidades, CV descargable y contacto directo por WhatsApp.",
    technologies: "C#, Blazor WebAssembly, Bootstrap, ASP.NET Core",
    github_url: "",
    live_demo_url: "https://portfolio-mar-seven.vercel.app",
    in_production: true,
    image_url: "/proyectos/portfolio-medico.jpg",
  },
  {
    id: 4,
    title: "Full-Stack Portfolio",
    short_description:
      "Este sitio. Segunda versión de mi portafolio, migrado de Blazor y una API en .NET a Next.js, con fondo interactivo en canvas, un buscaminas jugable y formulario de contacto con Resend.",
    technologies: "Next.js, React, TypeScript, Tailwind CSS, Resend, Vercel",
    github_url: "https://github.com/SalasmartinD/PortfolioSolution",
    live_demo_url: null,
    image_url: "/proyectos/portfolio.jpg",
  },
  {
    id: 5,
    title: "BielaSystems",
    short_description:
      "Plataforma web corporativa que centraliza servicios de consultoría y desarrollo de software a medida.",
    technologies: ".NET 10, Blazor, JavaScript, C#",
    github_url: "",
    live_demo_url: "https://www.bielasystems.com",
    in_production: true,
    image_url: "/proyectos/bielasystems.jpg",
  },
];
