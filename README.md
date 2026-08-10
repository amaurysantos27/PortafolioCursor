# Portafolio · Next.js + GraphQL

Portafolio full stack con **Next.js** (frontend), **Express**, **Apollo GraphQL** y datos de proyectos editables en el backend.

## Estructura

| Carpeta    | Descripción                                      |
| ---------- | ------------------------------------------------ |
| `backend/` | API GraphQL (Express + Apollo Server)            |
| `frontend/`| UI con animaciones (Framer Motion), diseño oscuro |

## Requisitos

- Node.js 20+

## Instalación

```bash
npm run install:all
cp frontend/.env.local.example frontend/.env.local
```

## Desarrollo

En dos terminales, o una sola con:

```bash
npm run dev
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- GraphQL: [http://localhost:4000/graphql](http://localhost:4000/graphql)

## Personalizar tus proyectos

1. **Perfil y proyectos:** edita `backend/src/data/projects.js` (nombre, email, links, lista de proyectos).
2. **Imágenes:** URLs externas o coloca archivos en `frontend/public/projects/` y usa `/projects/mi-foto.jpg` en `imageUrl`.
3. **Estilo:** tokens y utilidades en `frontend/src/app/globals.css`.

## GraphQL (ejemplo)

```graphql
query {
  profile {
    name
    skills
  }
  projects {
    title
    slug
    techStack
  }
}
```

## Producción

```bash
cd backend && npm start
cd frontend && npm run build && npm start
```

Define `NEXT_PUBLIC_GRAPHQL_URL` apuntando a tu API desplegada.
