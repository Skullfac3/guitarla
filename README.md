# 🎸 GuitarLA — Tienda de Guitarras con React

Tienda online de guitarras construida con **React 19** y **Vite**, con un sistema de diseño moderno, **modo oscuro / claro** y carrito de compras persistente.

> Proyecto desarrollado como práctica de React enfocada en **hooks personalizados**, **gestión de estado** y **diseño de componentes reutilizables**.

---

## ✨ Características

- 🌗 **Modo oscuro / claro** con toggle animado y persistencia en `localStorage`
- 🛒 **Carrito de compras** con agregar, quitar, modificar cantidad y vaciar
- 💾 **Persistencia** del carrito entre sesiones usando `localStorage`
- 📱 **Diseño 100% responsive** (mobile-first)
- ⚡ **Hooks personalizados** (`useCart`, `useTheme`) para separar la lógica de los componentes
- 🎨 **Sistema de diseño** basado en CSS custom properties (tokens)
- ♿ **Accesibilidad** con `aria-labels`, focus rings y soporte de `prefers-reduced-motion`
- 🚀 **Build optimizado** con Vite y el nuevo React Compiler

---

## 🛠️ Stack

| Categoría     | Tecnología                          |
|---------------|-------------------------------------|
| Framework     | React 19                            |
| Bundler       | Vite 8                              |
| Lenguaje      | JavaScript (ES2023+)                |
| Estilos       | CSS3 (custom properties + Flexbox)  |
| Tipografía    | Outfit (Google Fonts)               |
| Linter        | ESLint + plugin React Hooks         |
| Compilador    | Babel + React Compiler              |

---

## 📂 Estructura del proyecto

```
guitarla/
├── public/
│   └── img/                  # Imágenes de guitarras, logo y header
├── src/
│   ├── components/
│   │   ├── Header.jsx        # Cabecera con logo, toggle tema y carrito
│   │   └── Guitar.jsx        # Tarjeta de producto individual
│   ├── hooks/
│   │   ├── useCart.js        # Lógica del carrito (state + persistencia)
│   │   └── useTheme.js       # Lógica del toggle dark/light mode
│   ├── data/
│   │   └── db.js             # Datos (catálogo de guitarras)
│   ├── App.jsx               # Componente raíz
│   ├── main.jsx              # Entry point de la app
│   └── index.css             # Sistema de diseño + estilos globales
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Instalación y uso

### Requisitos previos
- [Node.js](https://nodejs.org/) versión 18 o superior
- pnpm o yarn

### Pasos

```bash
# 1. Clona el repositorio
git clone https://github.com/Skullfac3/guitarla.git
cd guitarla

# 2. Instala las dependencias
pnpm install

# 3. Inicia el servidor de desarrollo
pnpm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

### Scripts disponibles

```bash
pnpm run dev      # Servidor de desarrollo con HMR
pnpm run build    # Build de producción (carpeta /dist)
pnpm run preview  # Previsualiza el build de producción
pnpm run lint     # Análisis estático con ESLint
```
Por temas recientes de hackeo de npm, no se recomienda por el momento utilizar npm (dato  por Midudev)
---

## 🧠 Conceptos de React aplicados

Este proyecto pone en práctica:

- **Componentes funcionales** y composición
- **`useState`** para estado local
- **`useEffect`** para sincronizar con `localStorage` y el DOM
- **`useMemo`** para valores derivados (total del carrito)
- **Custom Hooks** para separar lógica (`useCart`, `useTheme`)
- **Lifting state up** para compartir estado entre componentes
- **CSS custom properties** y diseño tokenizado
- **LocalStorage API** para persistencia de datos
- **Event handling** y formularios controlados
