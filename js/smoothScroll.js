/**
 * Lenis Smooth Scroll Configuration
 * Implementación de scroll suave usando Lenis
 */

class SmoothScroll {
  constructor() {
    this.lenis = null;
    this.init();
  }

  /**
   * Inicializa Lenis smooth scroll
   */
  init() {
    // Verificar que Lenis esté disponible
    if (typeof Lenis === 'undefined') {
      Utils.log.error('Lenis is not loaded. Please include the Lenis library.');
      return;
    }

    // Configurar Lenis
    this.lenis = new Lenis({
      duration: 1.2,          // Duración del scroll (segundos)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing suave
      direction: 'vertical',  // Dirección del scroll
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,     // Desactivar en touch para mejor performance
      touchMultiplier: 2,
      infinite: false,
    });

    // Integrar con GSAP ScrollTrigger si está disponible
    if (typeof gsap !== 'undefined' && gsap.ScrollTrigger) {
      this.lenis.on('scroll', gsap.ScrollTrigger.update);
      
      gsap.ticker.add((time) => {
        this.lenis.raf(time * 1000);
      });
      
      gsap.ticker.lagSmoothing(0);
    } else {
      // Fallback sin GSAP
      this.startRAF();
    }

    // Setup anchor links
    this.setupAnchorLinks();

    // Log success
    Utils.log.success('Smooth scroll initialized');
  }

  /**
   * Request Animation Frame loop para Lenis
   */
  startRAF() {
    const raf = (time) => {
      this.lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  /**
   * Configura enlaces ancla para smooth scroll
   */
  setupAnchorLinks() {
    // Seleccionar todos los enlaces que apuntan a anclas
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Ignorar enlaces vacíos o solo "#"
        if (!href || href === '#') return;
        
        const target = document.querySelector(href);
        
        if (target) {
          e.preventDefault();
          
          // Obtener offset del navbar
          const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 80;
          
          // Scroll al elemento con offset
          this.scrollTo(target, {
            offset: -navbarHeight - 20,
            duration: 1.5
          });
        }
      });
    });
  }

  /**
   * Scroll a un elemento específico
   * @param {HTMLElement|string} target - Elemento o selector
   * @param {Object} options - Opciones de scroll
   */
  scrollTo(target, options = {}) {
    if (!this.lenis) return;

    const element = typeof target === 'string' 
      ? document.querySelector(target) 
      : target;

    if (!element) {
      Utils.log.warn('Scroll target not found:', target);
      return;
    }

    this.lenis.scrollTo(element, {
      offset: options.offset || 0,
      duration: options.duration || 1.2,
      easing: options.easing || ((t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))),
      immediate: options.immediate || false,
      lock: options.lock || false,
      onComplete: options.onComplete || null
    });
  }

  /**
   * Scroll al top de la página
   */
  scrollToTop(duration = 1.5) {
    if (!this.lenis) return;
    
    this.lenis.scrollTo('top', {
      duration,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
    });
  }

  /**
   * Detiene el scroll
   */
  stop() {
    if (this.lenis) {
      this.lenis.stop();
    }
  }

  /**
   * Inicia el scroll
   */
  start() {
    if (this.lenis) {
      this.lenis.start();
    }
  }

  /**
   * Destruye la instancia de Lenis
   */
  destroy() {
    if (this.lenis) {
      this.lenis.destroy();
      this.lenis = null;
      Utils.log.info('Smooth scroll destroyed');
    }
  }

  /**
   * Obtiene la posición actual del scroll
   * @returns {number}
   */
  getScroll() {
    return this.lenis ? this.lenis.scroll : window.pageYOffset;
  }

  /**
   * Obtiene el progreso del scroll (0-1)
   * @returns {number}
   */
  getProgress() {
    if (!this.lenis) return 0;
    
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    return this.lenis.scroll / maxScroll;
  }

  /**
   * Añade listener al evento scroll
   * @param {Function} callback - Función callback
   */
  onScroll(callback) {
    if (this.lenis) {
      this.lenis.on('scroll', callback);
    }
  }

  /**
   * Remueve listener del evento scroll
   * @param {Function} callback - Función callback
   */
  offScroll(callback) {
    if (this.lenis) {
      this.lenis.off('scroll', callback);
    }
  }
}

// Crear instancia global
let smoothScrollInstance = null;

// Inicializar cuando el DOM esté listo
function initSmoothScroll() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      smoothScrollInstance = new SmoothScroll();
    });
  } else {
    smoothScrollInstance = new SmoothScroll();
  }
}

// Exportar para uso global
window.SmoothScroll = SmoothScroll;
window.smoothScroll = smoothScrollInstance;

// Auto-inicializar
initSmoothScroll();
