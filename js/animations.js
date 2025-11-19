/**
 * GSAP Animations
 * Animaciones avanzadas usando GSAP y ScrollTrigger
 * Inspirado en FlowFest
 */

class Animations {
  constructor() {
    this.isGSAPLoaded = typeof gsap !== 'undefined';
    this.isScrollTriggerLoaded = this.isGSAPLoaded && typeof ScrollTrigger !== 'undefined';
    this.isSplitTextLoaded = this.isGSAPLoaded && typeof SplitText !== 'undefined';
    
    if (!this.isGSAPLoaded) {
      Utils.log.error('GSAP is not loaded');
      return;
    }

    this.init();
  }

  /**
   * Inicializa todas las animaciones
   */
  init() {
    // Registrar plugins
    if (this.isScrollTriggerLoaded) {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Configuración global de GSAP
    gsap.defaults({
      ease: 'power3.out',
      duration: 1
    });

    // Inicializar animaciones
    this.initHeroAnimations();
    this.initScrollRevealAnimations();
    this.initServiceCardsAnimations();
    this.initProjectCardsAnimations();
    this.initStatsCounters();
    this.initParallaxEffects();
    this.initNavbarAnimation();
    this.initMarqueeAnimation();

    Utils.log.success('GSAP animations initialized');
  }

  /**
   * Animaciones del Hero
   */
  initHeroAnimations() {
    const hero = Utils.$('.hero');
    if (!hero) return;

    // Timeline principal del hero
    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' }
    });

    // Animar badge
    const badge = Utils.$('.hero__badge', hero);
    if (badge) {
      tl.from(badge, {
        y: -30,
        opacity: 0,
        scale: 0.8,
        duration: 0.8,
        ease: 'back.out(1.7)'
      });
    }

    // Animar título con SplitText si está disponible
    const title = Utils.$('.hero__title', hero);
    if (title && this.isSplitTextLoaded) {
      // Dividir el texto en palabras
      const words = Utils.$$('.word', title);
      
      if (words.length > 0) {
        tl.from(words, {
          y: 100,
          opacity: 0,
          rotationX: -90,
          transformOrigin: '50% 50% -50px',
          stagger: 0.1,
          duration: 1,
          ease: 'back.out(1.2)'
        }, '-=0.4');
      }
    } else if (title) {
      // Fallback sin SplitText
      tl.from(title, {
        y: 50,
        opacity: 0,
        duration: 1
      }, '-=0.5');
    }

    // Animar descripción
    const description = Utils.$('.hero__description', hero);
    if (description) {
      tl.from(description, {
        y: 30,
        opacity: 0,
        duration: 0.8
      }, '-=0.6');
    }

    // Animar CTAs
    const ctas = Utils.$$('.hero__cta .btn', hero);
    if (ctas.length > 0) {
      tl.from(ctas, {
        y: 30,
        opacity: 0,
        scale: 0.9,
        stagger: 0.15,
        duration: 0.6,
        ease: 'back.out(1.5)'
      }, '-=0.5');
    }

    // Animar stats
    const stats = Utils.$$('.stat-card', hero);
    if (stats.length > 0) {
      tl.from(stats, {
        y: 30,
        opacity: 0,
        scale: 0.8,
        stagger: 0.1,
        duration: 0.6
      }, '-=0.4');
    }

    // Animar formas de fondo
    const bgShapes = Utils.$$('.hero__bg-shape', hero);
    if (bgShapes.length > 0) {
      gsap.from(bgShapes, {
        scale: 0,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: 'elastic.out(1, 0.5)'
      });

      // Animación continua de flotación
      bgShapes.forEach((shape, index) => {
        gsap.to(shape, {
          y: '+=30',
          x: '+=20',
          rotation: '+=10',
          duration: 3 + index,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      });
    }
  }

  /**
   * Animaciones de reveal al hacer scroll
   */
  initScrollRevealAnimations() {
    if (!this.isScrollTriggerLoaded) return;

    // Animar section headers
    const sectionHeaders = Utils.$$('.section-header');
    sectionHeaders.forEach(header => {
      gsap.from(header, {
        scrollTrigger: {
          trigger: header,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 0.8
      });
    });

    // Animar elementos con data-reveal
    const revealElements = Utils.$$('[data-reveal]');
    revealElements.forEach(element => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out'
      });
    });
  }

  /**
   * Animaciones de service cards
   */
  initServiceCardsAnimations() {
    if (!this.isScrollTriggerLoaded) return;

    const serviceCards = Utils.$$('.service-card');
    
    serviceCards.forEach((card, index) => {
      // Entrada inicial
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        y: 80,
        opacity: 0,
        rotationX: -15,
        transformPerspective: 1000,
        duration: 0.8,
        delay: index * 0.1,
        ease: 'back.out(1.5)'
      });

      // Hover effect mejorado con GSAP
      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          y: -12,
          scale: 1.02,
          boxShadow: '0 0 0 4px #0A0A0A, 8px 8px 0 0 #0A0A0A',
          duration: 0.3,
          ease: 'power2.out'
        });

        // Animar icono
        const icon = Utils.$('.service-card__icon', card);
        if (icon) {
          gsap.to(icon, {
            rotation: 360,
            scale: 1.1,
            duration: 0.5,
            ease: 'back.out(1.5)'
          });
        }
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          y: 0,
          scale: 1,
          boxShadow: '0 0 0 3px #0A0A0A, 4px 4px 0 0 #0A0A0A',
          duration: 0.3,
          ease: 'power2.out'
        });

        const icon = Utils.$('.service-card__icon', card);
        if (icon) {
          gsap.to(icon, {
            rotation: 0,
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
          });
        }
      });
    });
  }

  /**
   * Animaciones de project cards (stack effect)
   */
  initProjectCardsAnimations() {
    if (!this.isScrollTriggerLoaded) return;

    const projectCards = Utils.$$('.project-card');
    
    projectCards.forEach((card, index) => {
      // Pin effect para crear sensación de stack
      ScrollTrigger.create({
        trigger: card,
        start: 'top 20%',
        end: 'bottom 20%',
        pin: false,
        pinSpacing: false,
        onEnter: () => {
          gsap.to(card, {
            scale: 0.95,
            opacity: 0.8,
            duration: 0.3
          });
        },
        onLeaveBack: () => {
          gsap.to(card, {
            scale: 1,
            opacity: 1,
            duration: 0.3
          });
        }
      });

      // Entrada con rotación
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        },
        y: 100,
        opacity: 0,
        rotation: -5,
        transformOrigin: 'center center',
        duration: 0.8,
        delay: index * 0.15,
        ease: 'power3.out'
      });

      // Parallax en la imagen
      const image = Utils.$('.project-card__image', card);
      if (image) {
        gsap.to(image, {
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          },
          y: -30,
          ease: 'none'
        });
      }
    });
  }

  /**
   * Counter animado para stats
   */
  initStatsCounters() {
    if (!this.isScrollTriggerLoaded) return;

    const statNumbers = Utils.$$('.stat-card__number, .stat__value');
    
    statNumbers.forEach(stat => {
      const text = stat.textContent;
      const match = text.match(/(\d+)/);
      
      if (match) {
        const finalValue = parseInt(match[1]);
        const hasPlus = text.includes('+');
        const hasPercent = text.includes('%');
        
        ScrollTrigger.create({
          trigger: stat,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            gsap.from({ value: 0 }, {
              value: finalValue,
              duration: 2,
              ease: 'power2.out',
              onUpdate: function() {
                const currentValue = Math.round(this.targets()[0].value);
                let displayValue = currentValue.toString();
                
                if (hasPlus) displayValue += '+';
                if (hasPercent) displayValue += '%';
                
                stat.textContent = displayValue;
              }
            });
          }
        });
      }
    });
  }

  /**
   * Efectos parallax
   */
  initParallaxEffects() {
    if (!this.isScrollTriggerLoaded) return;

    // Parallax en elementos específicos
    const parallaxElements = Utils.$$('[data-parallax]');
    
    parallaxElements.forEach(element => {
      const speed = element.dataset.parallax || 0.5;
      
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        },
        y: (i, target) => -ScrollTrigger.maxScroll(window) * speed,
        ease: 'none'
      });
    });
  }

  /**
   * Animación del navbar al scroll
   */
  initNavbarAnimation() {
    const navbar = Utils.$('.navbar');
    if (!navbar || !this.isScrollTriggerLoaded) return;

    let lastScroll = 0;

    ScrollTrigger.create({
      start: 'top -80',
      end: 99999,
      onUpdate: (self) => {
        const currentScroll = self.scroll();
        
        if (currentScroll > lastScroll && currentScroll > 80) {
          // Scrolling down - ocultar navbar
          gsap.to(navbar, {
            y: -100,
            duration: 0.3,
            ease: 'power2.out'
          });
        } else {
          // Scrolling up - mostrar navbar
          gsap.to(navbar, {
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
          });
        }
        
        lastScroll = currentScroll;
      }
    });

    // Cambiar background al scroll
    ScrollTrigger.create({
      start: 'top -1',
      end: 99999,
      toggleClass: { targets: navbar, className: 'navbar--scrolled' },
      onEnter: () => {
        gsap.to(navbar, {
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          duration: 0.3
        });
      },
      onLeaveBack: () => {
        gsap.to(navbar, {
          backgroundColor: 'rgba(255, 255, 255, 1)',
          backdropFilter: 'blur(0px)',
          duration: 0.3
        });
      }
    });
  }

  /**
   * Animación del marquee mejorada
   */
  initMarqueeAnimation() {
    const marquees = Utils.$$('.marquee__track');
    
    marquees.forEach(track => {
      // Duplicar contenido para loop infinito suave
      const items = track.innerHTML;
      track.innerHTML += items;

      // Animar con GSAP para mejor control
      gsap.to(track, {
        x: '-50%',
        duration: 30,
        ease: 'none',
        repeat: -1
      });
    });
  }

  /**
   * Animación de hover en testimonial cards
   */
  initTestimonialHover() {
    const testimonialCards = Utils.$$('.testimonial-card');
    
    testimonialCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          y: -8,
          rotation: -2,
          scale: 1.02,
          duration: 0.3,
          ease: 'back.out(1.5)'
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          y: 0,
          rotation: 0,
          scale: 1,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
    });
  }

  /**
   * Animación del formulario de contacto
   */
  initFormAnimations() {
    const form = Utils.$('#contactForm');
    if (!form) return;

    const inputs = Utils.$$('.form-input', form);
    
    inputs.forEach(input => {
      input.addEventListener('focus', () => {
        gsap.to(input, {
          scale: 1.02,
          borderColor: '#FF6B35',
          duration: 0.2
        });
      });

      input.addEventListener('blur', () => {
        gsap.to(input, {
          scale: 1,
          duration: 0.2
        });
      });
    });

    // Animación al enviar
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const btn = Utils.$('button[type="submit"]', form);
      
      // Animación de éxito
      gsap.timeline()
        .to(btn, {
          scale: 0.9,
          duration: 0.1
        })
        .to(btn, {
          scale: 1.1,
          duration: 0.2
        })
        .to(btn, {
          scale: 1,
          duration: 0.1
        });
      
      Utils.log.success('Form submitted!');
    });
  }

  /**
   * Refresh ScrollTrigger (útil después de cambios en el DOM)
   */
  refresh() {
    if (this.isScrollTriggerLoaded) {
      ScrollTrigger.refresh();
    }
  }

  /**
   * Kill todas las animaciones
   */
  destroy() {
    if (this.isScrollTriggerLoaded) {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    }
    gsap.globalTimeline.clear();
  }
}

// Crear instancia global
let animationsInstance = null;

// Inicializar cuando esté listo
function initAnimations() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      animationsInstance = new Animations();
    });
  } else {
    animationsInstance = new Animations();
  }
}

// Exportar
window.Animations = Animations;
window.animations = animationsInstance;

// Auto-inicializar
initAnimations();
