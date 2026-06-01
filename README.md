# Nomus — Landing Page

Landing page del paquete Nomus construida con **Next.js 14** (App Router) + **TypeScript** + **CSS Modules**.

## 🚀 Inicio rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Abrir en el navegador
# http://localhost:3000
```

## 📦 Build de producción

```bash
npm run build
npm start
```

## 📁 Estructura del proyecto

```
nomus-landing/
├── app/
│   ├── globals.css          # Variables CSS, reset, utilidades globales
│   ├── layout.tsx           # Root layout (metadata, fuentes)
│   ├── page.tsx             # Página principal (todas las secciones)
│   └── page.module.css      # Estilos de la página principal
├── components/
│   ├── Navbar.tsx           # Barra de navegación (fixed, responsive)
│   └── Navbar.module.css    # Estilos del navbar
├── package.json
├── tsconfig.json
└── next.config.js
```

## 🎨 Secciones incluidas

- **Home** — Headline principal
- **Características** — Características principales del paquete + formatos de conversión
- **Instalación** — Instalación rápida del paquete
- **Footer** — Links y copyright
