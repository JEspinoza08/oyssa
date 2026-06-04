# OYSSA PERÚ - React + Vite

Proyecto convertido a React + Vite puro desde una base generada en Lovable/TanStack Start.

## Comandos

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Estructura principal

- `index.html`: SEO principal y punto de entrada.
- `src/main.tsx`: render de React.
- `src/App.tsx`: composición de la landing.
- `src/components/site`: secciones de la web.
- `src/assets`: imágenes usadas por la landing.

## Notas

- Se retiró TanStack Start, router SSR, server entry y configuración Lovable específica.
- Se dejó Vite estándar con React, Tailwind CSS y alias `@`.
- El logo generado por Lovable apuntaba a una ruta interna no portable; se reemplazó temporalmente por un bloque de texto `OYSSA` para evitar imagen rota.
