# 🚀 Mindset Marketing - Landing Page

Landing page profesional para agencia de marketing digital en **Buenos Aires, Argentina**. Inspirada en el diseño vibrante de FlowFest, con animaciones GSAP profesionales y arquitectura Clean Code.

[![Netlify Status](https://api.netlify.com/api/v1/badges/YOUR-BADGE-ID/deploy-status)](https://app.netlify.com/sites/YOUR-SITE-NAME/deploys)

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=white)

**🌐 Demo Live:** [Tu sitio en Netlify](https://mindset-marketing.netlify.app)

---

## ✨ Características

### 🎨 Diseño
- **Estilo FlowFest**: Colores vibrantes, contornos gruesos, esquinas redondeadas
- **Tipografía Bold**: Fredoka para displays, Outfit para texto
- **Componentes Sticker**: Efecto de pegatina con sombras múltiples
- **Responsive Design**: Mobile-first, adaptable a todos los dispositivos
- **Paleta Vibrante**: Naranja, rosa, amarillo sobre fondo beige

### 🎬 Animaciones
- **GSAP 3.13**: Motor principal de animaciones
- **ScrollTrigger**: Animaciones activadas por scroll
- **Lenis Smooth Scroll**: Scroll suave y natural
- **Split Text Effects**: Animación de texto letra por letra
- **Parallax Effects**: Movimientos sutiles en scroll
- **Hover Animations**: Efectos 3D en cards
- **Marquee Infinito**: Banner animado con servicios
- **Counter Animations**: Números animados en estadísticas

### 🏗️ Arquitectura
- **Clean Code**: Código limpio, comentado y mantenible
- **Modular**: Componentes separados y reutilizables
- **SOLID Principles**: Principios de diseño aplicados
- **Performance**: Optimizado para carga rápida
- **Accesibilidad**: ARIA labels, keyboard navigation
- **SEO Ready**: Semantic HTML, meta tags

## 📁 Estructura del Proyecto

```
mindset/
├── index.html                 # HTML principal
├── css/
│   ├── variables.css          # Design tokens y variables CSS
│   ├── reset.css              # Normalización y reset
│   ├── layout.css             # Sistema de layout y grid
│   ├── components.css         # Componentes UI
│   └── animations.css         # Keyframes y animaciones CSS
├── js/
│   ├── utils.js               # Funciones helper
│   ├── smoothScroll.js        # Configuración de Lenis
│   ├── animations.js          # Animaciones GSAP
│   └── main.js                # Coordinador principal
├── assets/
│   ├── images/
│   └── fonts/
└── README.md
```

## 🚀 Instalación y Uso

### Requisitos
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Servidor local (opcional pero recomendado)

### Opción 1: Abrir directamente
1. Abre `index.html` en tu navegador
2. ¡Listo! La página funciona sin servidor

### Opción 2: Con servidor local (recomendado)

#### Usando Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Usando Node.js (http-server):
```bash
npx http-server -p 8000
```

#### Usando VS Code:
- Instala la extensión "Live Server"
- Click derecho en `index.html` → "Open with Live Server"

Luego visita: `http://localhost:8000`

## 🎯 Secciones de la Página

### 1. **Hero Section**
- Título animado con split text effect
- Badge flotante
- CTAs principales
- Estadísticas animadas
- Background con shapes animadas

### 2. **Marquee**
- Banner infinito con servicios
- Animación CSS + GSAP
- Pausa al hover

### 3. **Servicios**
- 6 cards de servicios
- Animación de entrada escalonada
- Hover effects 3D
- Iconos rotativos

### 4. **Proyectos**
- Cards con efecto stack
- Parallax en imágenes
- Stats con counters animados
- Gradientes dinámicos

### 5. **Testimonios**
- 3 testimonial cards
- Rotación al hover
- Rating con estrellas
- Avatares coloridos

### 6. **CTA/Contacto**
- Formulario funcional
- Validación en tiempo real
- Animaciones de feedback
- Background con círculos decorativos

### 7. **Footer**
- Links organizados
- Social media
- Información de contacto
- Responsive

## 🎨 Personalización

### Colores
Edita `css/variables.css`:

```css
:root {
  --color-primary: #FF6B35;        /* Tu color principal */
  --color-secondary: #FFB3D9;      /* Color secundario */
  --color-accent-yellow: #FFC759;  /* Acentos */
  /* ... más colores */
}
```

### Tipografía
Cambia las fuentes en el `<head>` de `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=TuFuente..." rel="stylesheet">
```

Y actualiza en `css/variables.css`:

```css
:root {
  --font-display: 'TuFuenteDisplay', cursive;
  --font-body: 'TuFuenteBody', sans-serif;
}
```

### Contenido
- **Textos**: Edita directamente en `index.html`
- **Imágenes**: Reemplaza en la carpeta `assets/images/`
- **Colores de tags**: Modifica en `css/variables.css` (sección de tag colors)

## 🛠️ Tecnologías Utilizadas

### Core
- HTML5 (Semantic)
- CSS3 (Variables, Grid, Flexbox, Animations)
- JavaScript ES6+ (Classes, Modules, Async/Await)

### Librerías
- **GSAP 3.13.0** - Animaciones profesionales
  - ScrollTrigger - Animaciones por scroll
  - SplitText - Efectos de texto
- **Lenis 1.3.1** - Smooth scrolling
- **Google Fonts** - Tipografías web

### CDN Links
```html
<!-- GSAP -->
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js"></script>

<!-- Lenis -->
<script src="https://cdn.jsdelivr.net/npm/lenis@1.3.1/dist/lenis.min.js"></script>
```

## 📱 Responsive Breakpoints

```css
/* Mobile: < 768px */
/* Tablet: 768px - 1024px */
/* Desktop: > 1024px */
```

La página utiliza un enfoque **mobile-first** con media queries para tablets y desktops.

## ♿ Accesibilidad

- Semantic HTML5
- ARIA labels en botones e interactivos
- Keyboard navigation
- Focus visible states
- Reduced motion support
- Alto contraste de colores
- Alt text en imágenes (añadir según necesidad)

## ⚡ Performance

### Optimizaciones implementadas:
- **Lazy loading** de imágenes
- **Debounce/Throttle** en eventos de scroll/resize
- **Will-change** para animaciones
- **Hardware acceleration** (transform 3D)
- **Minificación** recomendada para producción
- **CDN** para librerías externas

### Métricas esperadas:
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Cumulative Layout Shift: < 0.1

## 🐛 Debugging

La app incluye helpers de debugging en la consola:

```javascript
// Ver logs
Utils.log.info('Info message');
Utils.log.success('Success message');
Utils.log.warn('Warning message');
Utils.log.error('Error message');

// Acceder a instancias globales
window.app           // Instancia principal
window.animations    // Controlador de animaciones
window.smoothScroll  // Instancia de Lenis
window.Utils         // Utilidades
```

## 📝 Tareas Pendientes

- [ ] Integrar backend para formulario de contacto
- [ ] Añadir más proyectos reales con imágenes
- [ ] Implementar modo oscuro
- [ ] Añadir blog section
- [ ] Integrar Google Analytics
- [ ] Optimizar imágenes (WebP, AVIF)
- [ ] Añadir animaciones de cursor personalizado
- [ ] Implementar service worker para PWA

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más información.

## 🙏 Créditos

- Inspirado en [FlowFest](https://www.flowfest.co.uk/)
- Animaciones con [GSAP](https://greensock.com/gsap/)
- Smooth scroll con [Lenis](https://github.com/studio-freight/lenis)
- Tipografías de [Google Fonts](https://fonts.google.com/)

## 📞 Contacto

**Mindset Marketing**
- Email: hola@mindset.com
- Teléfono: +54 11 1234 5678
- Ubicación: Buenos Aires, Argentina

**Developed by:** [pmdevop.com](https://pmdevop.com)

---

⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!

**Hecho con ❤️ y mucho ☕**
