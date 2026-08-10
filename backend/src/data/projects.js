/**
 * Edita este archivo para añadir tus proyectos reales.
 * Las imágenes pueden ser URLs externas o rutas servidas desde /public del frontend.
 */
export const projects = [
  {
    id: "1",
    title: "Neural Commerce",
    slug: "neural-commerce",
    description: "Plataforma e-commerce con recomendaciones ML en tiempo real.",
    longDescription:
      "Arquitectura event-driven con microservicios, cola de mensajes y panel analítico. Optimización de conversión mediante embeddings de productos.",
    techStack: ["Node.js", "GraphQL", "Redis", "PostgreSQL", "React"],
    imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    demoUrl: "https://example.com",
    repoUrl: "https://github.com",
    featured: true,
    category: "Full Stack",
    year: 2025,
    accent: "#6366f1",
  },
  {
    id: "2",
    title: "Pulse Analytics",
    slug: "pulse-analytics",
    description: "Dashboard de métricas con visualizaciones interactivas y alertas.",
    longDescription:
      "Ingesta de streams, agregaciones en ventanas temporales y exportación a PDF. Diseño accesible WCAG 2.1.",
    techStack: ["Next.js", "D3.js", "GraphQL", "TimescaleDB"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    demoUrl: null,
    repoUrl: "https://github.com",
    featured: true,
    category: "Frontend",
    year: 2024,
    accent: "#06b6d4",
  },
  {
    id: "3",
    title: "Vault API Gateway",
    slug: "vault-api-gateway",
    description: "API gateway con rate limiting, OAuth2 y observabilidad OpenTelemetry.",
    longDescription:
      "Plugin system para transformaciones de request/response, circuit breakers y despliegue en Kubernetes.",
    techStack: ["Express", "GraphQL", "Docker", "Prometheus"],
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    demoUrl: null,
    repoUrl: "https://github.com",
    featured: false,
    category: "Backend",
    year: 2024,
    accent: "#a855f7",
  },
  {
    id: "4",
    title: "Studio Collab",
    slug: "studio-collab",
    description: "Editor colaborativo en tiempo real con CRDT y presencia de usuarios.",
    longDescription:
      "Sincronización offline-first, historial de versiones y comentarios anclados al documento.",
    techStack: ["TypeScript", "WebSockets", "Yjs", "Next.js"],
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    demoUrl: "https://example.com",
    repoUrl: "https://github.com",
    featured: true,
    category: "Full Stack",
    year: 2025,
    accent: "#f97316",
  },
];

export const profile = {
  name: "Amaury",
  role: "Software Engineer",
  tagline: "Construyo productos digitales con código limpio y experiencias memorables.",
  email: "tu-email@ejemplo.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  location: "Latinoamérica",
  skills: [
    "Node.js",
    "GraphQL",
    "Express",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Docker",
    "AWS",
  ],
};
