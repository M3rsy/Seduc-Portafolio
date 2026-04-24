# Seduc Portafolio

Sitio web tipo landing page para un servicio de asesoria academica profesional. El proyecto presenta servicios, proceso de trabajo, testimonios y un formulario de contacto para captar estudiantes interesados en orientacion universitaria, tesis, examenes, posgrado, tutorias y planificacion de carrera.

## Tecnologias

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- PostCSS

## Secciones

- Hero principal con indicadores de confianza y llamadas a la accion.
- Servicios academicos organizados por categoria.
- Seccion sobre el equipo y sus resultados.
- Proceso de trabajo en cuatro pasos.
- Testimonios de estudiantes.
- Formulario de contacto con estado de envio simulado.
- Footer con navegacion e informacion de marca.

## Requisitos

- Node.js 18 o superior
- npm

## Instalacion

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

Abre `http://localhost:3000` en el navegador.

## Build de produccion

```bash
npm run build
npm run start
```

## Estructura principal

```text
app/
  globals.css
  layout.tsx
  page.tsx
components/
  About.tsx
  Contact.tsx
  Footer.tsx
  Hero.tsx
  Navbar.tsx
  Process.tsx
  Services.tsx
  Testimonials.tsx
```

## Notas

- `node_modules/` y `.next/` no se suben al repositorio.
- El formulario de contacto actualmente simula el envio desde el cliente.
- Los datos de contacto y redes sociales pueden ajustarse en `components/Contact.tsx`.
