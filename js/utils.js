/**
 * Utility Functions
 * Funciones helper reutilizables
 */

const Utils = {
  /**
   * Verifica si un elemento está en el viewport
   * @param {HTMLElement} element - Elemento a verificar
   * @param {number} threshold - Porcentaje de visibilidad requerido (0-1)
   * @returns {boolean}
   */
  isInViewport(element, threshold = 0.5) {
    if (!element) return false;
    
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    
    return (
      rect.top <= windowHeight * (1 - threshold) &&
      rect.bottom >= windowHeight * threshold
    );
  },

  /**
   * Debounce function para optimizar eventos
   * @param {Function} func - Función a ejecutar
   * @param {number} wait - Tiempo de espera en ms
   * @returns {Function}
   */
  debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  /**
   * Throttle function para optimizar eventos
   * @param {Function} func - Función a ejecutar
   * @param {number} limit - Límite de tiempo en ms
   * @returns {Function}
   */
  throttle(func, limit = 300) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  /**
   * Query selector helper
   * @param {string} selector - Selector CSS
   * @param {HTMLElement} parent - Elemento padre (opcional)
   * @returns {HTMLElement|null}
   */
  $(selector, parent = document) {
    return parent.querySelector(selector);
  },

  /**
   * Query selector all helper
   * @param {string} selector - Selector CSS
   * @param {HTMLElement} parent - Elemento padre (opcional)
   * @returns {NodeList}
   */
  $$(selector, parent = document) {
    return parent.querySelectorAll(selector);
  },

  /**
   * Añade evento a múltiples elementos
   * @param {NodeList|Array} elements - Elementos
   * @param {string} event - Tipo de evento
   * @param {Function} handler - Manejador del evento
   */
  addEventToElements(elements, event, handler) {
    elements.forEach(element => {
      element.addEventListener(event, handler);
    });
  },

  /**
   * Obtiene el viewport width
   * @returns {number}
   */
  getViewportWidth() {
    return Math.max(
      document.documentElement.clientWidth || 0,
      window.innerWidth || 0
    );
  },

  /**
   * Obtiene el viewport height
   * @returns {number}
   */
  getViewportHeight() {
    return Math.max(
      document.documentElement.clientHeight || 0,
      window.innerHeight || 0
    );
  },

  /**
   * Detecta si es dispositivo móvil
   * @returns {boolean}
   */
  isMobile() {
    return this.getViewportWidth() < 768;
  },

  /**
   * Detecta si es tablet
   * @returns {boolean}
   */
  isTablet() {
    const width = this.getViewportWidth();
    return width >= 768 && width < 1024;
  },

  /**
   * Detecta si es desktop
   * @returns {boolean}
   */
  isDesktop() {
    return this.getViewportWidth() >= 1024;
  },

  /**
   * Smooth scroll a un elemento
   * @param {string|HTMLElement} target - Selector o elemento
   * @param {number} offset - Offset desde el top
   */
  scrollTo(target, offset = 0) {
    const element = typeof target === 'string' ? this.$(target) : target;
    if (!element) return;

    const targetPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = targetPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  },

  /**
   * Genera número aleatorio en rango
   * @param {number} min - Valor mínimo
   * @param {number} max - Valor máximo
   * @returns {number}
   */
  random(min, max) {
    return Math.random() * (max - min) + min;
  },

  /**
   * Genera número entero aleatorio en rango
   * @param {number} min - Valor mínimo
   * @param {number} max - Valor máximo
   * @returns {number}
   */
  randomInt(min, max) {
    return Math.floor(this.random(min, max));
  },

  /**
   * Clamp value between min and max
   * @param {number} value - Valor a limitar
   * @param {number} min - Mínimo
   * @param {number} max - Máximo
   * @returns {number}
   */
  clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  },

  /**
   * Linear interpolation
   * @param {number} start - Valor inicial
   * @param {number} end - Valor final
   * @param {number} amount - Cantidad (0-1)
   * @returns {number}
   */
  lerp(start, end, amount) {
    return start + (end - start) * amount;
  },

  /**
   * Map value from one range to another
   * @param {number} value - Valor a mapear
   * @param {number} inMin - Input mínimo
   * @param {number} inMax - Input máximo
   * @param {number} outMin - Output mínimo
   * @param {number} outMax - Output máximo
   * @returns {number}
   */
  map(value, inMin, inMax, outMin, outMax) {
    return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
  },

  /**
   * Formatea número con separadores de miles
   * @param {number} num - Número a formatear
   * @returns {string}
   */
  formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  },

  /**
   * Trunca texto a longitud específica
   * @param {string} text - Texto a truncar
   * @param {number} length - Longitud máxima
   * @returns {string}
   */
  truncate(text, length = 100) {
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
  },

  /**
   * Capitaliza primera letra
   * @param {string} str - String a capitalizar
   * @returns {string}
   */
  capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  },

  /**
   * Añade clase con delay
   * @param {HTMLElement} element - Elemento
   * @param {string} className - Nombre de clase
   * @param {number} delay - Delay en ms
   */
  addClassWithDelay(element, className, delay = 0) {
    setTimeout(() => {
      element.classList.add(className);
    }, delay);
  },

  /**
   * Toggle clase
   * @param {HTMLElement} element - Elemento
   * @param {string} className - Nombre de clase
   */
  toggleClass(element, className) {
    element.classList.toggle(className);
  },

  /**
   * Obtiene coordenadas del mouse relativas al elemento
   * @param {MouseEvent} event - Evento del mouse
   * @param {HTMLElement} element - Elemento de referencia
   * @returns {{x: number, y: number}}
   */
  getMousePosition(event, element) {
    const rect = element.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  },

  /**
   * Preload images
   * @param {Array<string>} urls - Array de URLs de imágenes
   * @returns {Promise}
   */
  preloadImages(urls) {
    const promises = urls.map(url => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = url;
      });
    });
    return Promise.all(promises);
  },

  /**
   * Wait for specified time
   * @param {number} ms - Milliseconds to wait
   * @returns {Promise}
   */
  wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  /**
   * Copy text to clipboard
   * @param {string} text - Text to copy
   * @returns {Promise}
   */
  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      console.error('Failed to copy:', err);
      return false;
    }
  },

  /**
   * Get scroll percentage
   * @returns {number} - Percentage (0-100)
   */
  getScrollPercentage() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    return (winScroll / height) * 100;
  },

  /**
   * Detect if element is fully visible
   * @param {HTMLElement} element - Element to check
   * @returns {boolean}
   */
  isFullyVisible(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  },

  /**
   * Get random color
   * @returns {string} - Hex color
   */
  getRandomColor() {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  },

  /**
   * Parse URL parameters
   * @param {string} url - URL to parse (default: window.location.href)
   * @returns {Object} - Object with parameters
   */
  getUrlParams(url = window.location.href) {
    const params = {};
    const parser = new URL(url);
    parser.searchParams.forEach((value, key) => {
      params[key] = value;
    });
    return params;
  },

  /**
   * LocalStorage helper with JSON support
   */
  storage: {
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (e) {
        console.error('Storage error:', e);
        return false;
      }
    },
    
    get(key, defaultValue = null) {
      try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
      } catch (e) {
        console.error('Storage error:', e);
        return defaultValue;
      }
    },
    
    remove(key) {
      try {
        localStorage.removeItem(key);
        return true;
      } catch (e) {
        console.error('Storage error:', e);
        return false;
      }
    },
    
    clear() {
      try {
        localStorage.clear();
        return true;
      } catch (e) {
        console.error('Storage error:', e);
        return false;
      }
    }
  },

  /**
   * Log helper para debugging
   */
  log: {
    info(...args) {
      console.log('%c[INFO]', 'color: #4CC9F0; font-weight: bold;', ...args);
    },
    
    success(...args) {
      console.log('%c[SUCCESS]', 'color: #06FFA5; font-weight: bold;', ...args);
    },
    
    warn(...args) {
      console.warn('%c[WARNING]', 'color: #FFC759; font-weight: bold;', ...args);
    },
    
    error(...args) {
      console.error('%c[ERROR]', 'color: #FF006E; font-weight: bold;', ...args);
    }
  }
};

// Export para uso global
window.Utils = Utils;
