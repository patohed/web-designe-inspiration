/**
 * Main Application Script
 * Coordinador principal de la aplicación
 */

class App {
  constructor() {
    this.isInitialized = false;
    this.mobileMenuOpen = false;
    
    // Bind methods
    this.handleResize = Utils.debounce(this.handleResize.bind(this), 250);
    this.handleScroll = Utils.throttle(this.handleScroll.bind(this), 100);
    
    this.init();
  }

  /**
   * Inicializa la aplicación
   */
  init() {
    if (this.isInitialized) return;

    Utils.log.info('Initializing application...');

    // Setup
    this.setupMobileMenu();
    this.setupScrollIndicator();
    this.setupFormHandling();
    this.setupBackToTop();
    this.setupLazyLoading();
    this.setupEventListeners();

    // Mark as initialized
    this.isInitialized = true;
    
    // Log success
    Utils.log.success('Application initialized successfully');

    // Performance metrics
    this.logPerformance();
  }

  /**
   * Configurar menú móvil
   */
  setupMobileMenu() {
    const toggle = Utils.$('.navbar__toggle');
    const menu = Utils.$('.navbar__menu');
    const navbar = Utils.$('.navbar');
    
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
      this.mobileMenuOpen = !this.mobileMenuOpen;
      
      // Toggle classes
      toggle.classList.toggle('is-active');
      menu.classList.toggle('is-open');
      navbar.classList.toggle('menu-open');
      
      // Animate toggle lines
      const lines = Utils.$$('.navbar__toggle-line', toggle);
      if (this.mobileMenuOpen) {
        if (typeof gsap !== 'undefined') {
          gsap.to(lines[0], { rotation: 45, y: 7, duration: 0.3 });
          gsap.to(lines[1], { opacity: 0, duration: 0.2 });
          gsap.to(lines[2], { rotation: -45, y: -7, duration: 0.3 });
        }
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
      } else {
        if (typeof gsap !== 'undefined') {
          gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3 });
          gsap.to(lines[1], { opacity: 1, duration: 0.2 });
          gsap.to(lines[2], { rotation: 0, y: 0, duration: 0.3 });
        }
        
        // Restore body scroll
        document.body.style.overflow = '';
      }
    });

    // Close menu on link click
    const menuLinks = Utils.$$('.navbar__link', menu);
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (this.mobileMenuOpen) {
          toggle.click();
        }
      });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (this.mobileMenuOpen && 
          !navbar.contains(e.target)) {
        toggle.click();
      }
    });
  }

  /**
   * Configurar indicador de scroll
   */
  setupScrollIndicator() {
    const indicator = Utils.$('.scroll-indicator');
    if (!indicator) return;

    indicator.addEventListener('click', () => {
      const firstSection = Utils.$('section:not(.hero)');
      if (firstSection && window.smoothScroll) {
        window.smoothScroll.scrollTo(firstSection);
      } else if (firstSection) {
        firstSection.scrollIntoView({ behavior: 'smooth' });
      }
    });

    // Hide on scroll
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      if (scrolled > 100) {
        indicator.style.opacity = '0';
        indicator.style.pointerEvents = 'none';
      } else {
        indicator.style.opacity = '1';
        indicator.style.pointerEvents = 'auto';
      }
    });
  }

  /**
   * Configurar manejo de formularios
   */
  setupFormHandling() {
    const form = Utils.$('#contactForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const btn = Utils.$('button[type="submit"]', form);
      const originalText = btn.textContent;
      
      // Loading state
      btn.disabled = true;
      btn.textContent = 'Enviando...';
      
      // Simulate API call
      await Utils.wait(2000);
      
      // Success state
      btn.textContent = '¡Enviado! ✓';
      btn.style.background = '#06FFA5';
      
      // Reset form
      form.reset();
      
      // Reset button after delay
      await Utils.wait(2000);
      btn.disabled = false;
      btn.textContent = originalText;
      btn.style.background = '';
      
      // Show success message
      this.showNotification('¡Gracias! Te contactaremos pronto.', 'success');
    });

    // Input validation
    const inputs = Utils.$$('.form-input', form);
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        this.validateInput(input);
      });
    });
  }

  /**
   * Validar input
   */
  validateInput(input) {
    const value = input.value.trim();
    
    if (input.hasAttribute('required') && !value) {
      input.style.borderColor = '#FF006E';
      return false;
    }
    
    if (input.type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        input.style.borderColor = '#FF006E';
        return false;
      }
    }
    
    input.style.borderColor = '';
    return true;
  }

  /**
   * Configurar botón back to top
   */
  setupBackToTop() {
    // Create button if doesn't exist
    let backToTopBtn = Utils.$('.back-to-top');
    
    if (!backToTopBtn) {
      backToTopBtn = document.createElement('button');
      backToTopBtn.className = 'back-to-top';
      backToTopBtn.innerHTML = '↑';
      backToTopBtn.setAttribute('aria-label', 'Back to top');
      document.body.appendChild(backToTopBtn);
      
      // Add styles
      Object.assign(backToTopBtn.style, {
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        background: 'var(--color-primary)',
        color: 'white',
        border: '3px solid var(--color-black)',
        fontSize: '24px',
        cursor: 'pointer',
        opacity: '0',
        pointerEvents: 'none',
        transition: 'all 0.3s ease',
        zIndex: '1000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
      });
    }

    // Show/hide on scroll
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      
      if (scrolled > 500) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.pointerEvents = 'auto';
      } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.pointerEvents = 'none';
      }
    });

    // Click handler
    backToTopBtn.addEventListener('click', () => {
      if (window.smoothScroll) {
        window.smoothScroll.scrollToTop();
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    // Hover effect
    backToTopBtn.addEventListener('mouseenter', () => {
      backToTopBtn.style.transform = 'translateY(-5px) scale(1.1)';
    });

    backToTopBtn.addEventListener('mouseleave', () => {
      backToTopBtn.style.transform = 'translateY(0) scale(1)';
    });
  }

  /**
   * Configurar lazy loading de imágenes
   */
  setupLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
      // Browser soporta lazy loading nativo
      const images = Utils.$$('img[data-src]');
      images.forEach(img => {
        img.src = img.dataset.src;
      });
    } else {
      // Fallback con Intersection Observer
      this.setupIntersectionObserver();
    }
  }

  /**
   * Setup Intersection Observer para lazy loading
   */
  setupIntersectionObserver() {
    const images = Utils.$$('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }

  /**
   * Configurar event listeners
   */
  setupEventListeners() {
    // Resize
    window.addEventListener('resize', this.handleResize);
    
    // Scroll
    window.addEventListener('scroll', this.handleScroll);
    
    // Page visibility
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        Utils.log.info('Page hidden');
      } else {
        Utils.log.info('Page visible');
      }
    });

    // Before unload
    window.addEventListener('beforeunload', () => {
      this.cleanup();
    });
  }

  /**
   * Handle resize
   */
  handleResize() {
    const width = Utils.getViewportWidth();
    
    Utils.log.info(`Viewport resized: ${width}px`);

    // Close mobile menu if resized to desktop
    if (width >= 1024 && this.mobileMenuOpen) {
      const toggle = Utils.$('.navbar__toggle');
      if (toggle) toggle.click();
    }

    // Refresh animations
    if (window.animations) {
      window.animations.refresh();
    }
  }

  /**
   * Handle scroll
   */
  handleScroll() {
    const scrolled = window.pageYOffset;
    const progress = Utils.getScrollPercentage();
    
    // Update body data attribute
    document.body.dataset.scrolled = scrolled > 100;
    document.body.dataset.scrollProgress = Math.round(progress);
  }

  /**
   * Mostrar notificación
   */
  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    Object.assign(notification.style, {
      position: 'fixed',
      top: '100px',
      right: '30px',
      padding: '16px 24px',
      background: type === 'success' ? '#06FFA5' : '#FF6B35',
      color: type === 'success' ? '#0A0A0A' : '#FFFFFF',
      borderRadius: '24px',
      fontWeight: 'bold',
      boxShadow: '0 0 0 3px #0A0A0A, 4px 4px 0 0 #0A0A0A',
      zIndex: '9999',
      animation: 'slideInRight 0.3s ease',
      maxWidth: '300px'
    });

    document.body.appendChild(notification);

    // Auto remove
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.3s ease';
      setTimeout(() => {
        notification.remove();
      }, 300);
    }, 3000);
  }

  /**
   * Log performance metrics
   */
  logPerformance() {
    if (window.performance && window.performance.timing) {
      const timing = window.performance.timing;
      const loadTime = timing.loadEventEnd - timing.navigationStart;
      const domReady = timing.domContentLoadedEventEnd - timing.navigationStart;
      
      Utils.log.info('Performance Metrics:');
      Utils.log.info(`- Page Load Time: ${loadTime}ms`);
      Utils.log.info(`- DOM Ready: ${domReady}ms`);
    }
  }

  /**
   * Cleanup on unload
   */
  cleanup() {
    Utils.log.info('Cleaning up...');
    
    // Remove event listeners
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('scroll', this.handleScroll);
    
    // Destroy animations
    if (window.animations) {
      window.animations.destroy();
    }
    
    // Destroy smooth scroll
    if (window.smoothScroll) {
      window.smoothScroll.destroy();
    }
  }
}

// Initialize app when DOM is ready
let appInstance = null;

function initApp() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      appInstance = new App();
    });
  } else {
    appInstance = new App();
  }
}

// Export
window.App = App;
window.app = appInstance;

// Auto-initialize
initApp();

// Add CSS for notifications dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(400px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);
