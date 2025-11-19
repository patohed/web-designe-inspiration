# 🚀 Quick Start Guide

## Visualizar la Landing Page

### Método 1: Servidor con Node.js (Recomendado)
```bash
# Desde la carpeta mindset
npx http-server -p 8000
```
Luego abre: http://localhost:8000

### Método 2: VS Code Live Server
1. Instala extensión "Live Server" en VS Code
2. Click derecho en `index.html`
3. Selecciona "Open with Live Server"

### Método 3: Abrir directamente
Doble click en `index.html` (funciona pero sin servidor)

## ⚡ Características Principales

### 🎨 Diseño
- Colores vibrantes estilo FlowFest
- Contornos gruesos negros (sticker effect)
- Tipografías bold y display
- Responsive mobile-first

### 🎬 Animaciones
- **Hero**: Split text animado + shapes flotantes
- **Scroll**: Reveals suaves con ScrollTrigger
- **Cards**: Hover 3D + rotación de iconos
- **Marquee**: Banner infinito animado
- **Stats**: Counters animados
- **Smooth Scroll**: Lenis para scroll suave

### 📱 Secciones
1. **Hero** - Título impactante con CTAs
2. **Marquee** - Banner de servicios
3. **Servicios** - 6 cards con detalles
4. **Proyectos** - Casos de éxito con stats
5. **Testimonios** - Reviews de clientes
6. **Contacto** - Formulario funcional
7. **Footer** - Links e información

## 🎨 Personalizar

### Cambiar Colores
Edita `css/variables.css` línea 9:
```css
--color-primary: #TU_COLOR;
```

### Cambiar Textos
Edita `index.html` - busca el texto y reemplaza

### Cambiar Fuentes
Edita `index.html` línea 13 y `css/variables.css` línea 62

## 🛠️ Tecnologías

- **HTML5** + **CSS3** + **JavaScript ES6+**
- **GSAP 3.13** - Animaciones
- **Lenis 1.3** - Smooth scroll
- **Google Fonts** - Tipografías

## 📊 Estructura de Archivos

```
mindset/
├── index.html           ← Página principal
├── css/
│   ├── variables.css    ← Colores y tokens
│   ├── reset.css        ← Normalización
│   ├── layout.css       ← Estructura
│   ├── components.css   ← Componentes
│   └── animations.css   ← Animaciones CSS
├── js/
│   ├── utils.js         ← Helpers
│   ├── smoothScroll.js  ← Lenis config
│   ├── animations.js    ← GSAP animations
│   └── main.js          ← Inicializador
└── assets/
    └── images/          ← Tus imágenes aquí
```

## ✅ Checklist de Lanzamiento

- [ ] Reemplazar textos con tu contenido
- [ ] Añadir imágenes reales en `assets/images/`
- [ ] Actualizar información de contacto
- [ ] Configurar formulario con backend real
- [ ] Cambiar colores de marca (opcional)
- [ ] Optimizar imágenes (WebP/AVIF)
- [ ] Probar en móvil y tablet
- [ ] Añadir favicon.ico
- [ ] Configurar meta tags SEO
- [ ] Google Analytics (opcional)

## 🐛 Solución de Problemas

### Animaciones no funcionan
- Verifica que GSAP esté cargado (revisa consola)
- Comprueba conexión a internet (CDN)

### Scroll no es suave
- Verifica que Lenis esté cargado
- Mira la consola por errores

### Página se ve rota
- Abre con servidor (no directamente)
- Verifica rutas de archivos CSS/JS

## 📞 Soporte

Revisa la consola del navegador (F12) para ver:
- Logs de inicialización
- Errores de carga
- Performance metrics

## 🎯 Próximos Pasos

1. **Personaliza** el contenido
2. **Añade** tus proyectos reales
3. **Integra** un backend para el form
4. **Optimiza** las imágenes
5. **Despliega** en Netlify/Vercel

---

**¡Tu landing page está lista para impresionar! 🎉**

Servidor corriendo en: http://localhost:8000
