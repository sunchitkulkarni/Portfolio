/**
 * Sunchit S Kulkarni — Portfolio Scripts
 * Handles theme, animations, navigation, forms, and interactions
 */

(function () {
  'use strict';

  /* =============================================
     CONFIGURATION — Update EmailJS credentials here
     ============================================= */
  const CONFIG = {
    emailjs: {
      publicKey: 'YOUR_PUBLIC_KEY',      // Replace with your EmailJS public key
      serviceId: 'YOUR_SERVICE_ID',      // Replace with your EmailJS service ID
      templateId: 'YOUR_TEMPLATE_ID'     // Replace with your EmailJS template ID
    },
    typing: {
      strings: [
        'Computer Science Student',
        'Data Analytics Enthusiast',
        'Aspiring Software Engineer',
        'Python Developer',
        'Full Stack Developer'
      ],
      typeSpeed: 55,
      backSpeed: 35,
      backDelay: 1800,
      startDelay: 800
    }
  };

  /* --- DOM Elements --- */
  const DOM = {
    html: document.documentElement,
    body: document.body,
    loadingScreen: document.getElementById('loading-screen'),
    scrollProgress: document.getElementById('scroll-progress'),
    mainNav: document.getElementById('main-nav'),
    navLinks: document.querySelectorAll('#main-nav .nav-link'),
    themeToggle: document.getElementById('theme-toggle'),
    backToTop: document.getElementById('back-to-top'),
    typedText: document.getElementById('typed-text'),
    contactForm: document.getElementById('contact-form'),
    formFeedback: document.getElementById('form-feedback'),
    formSubmit: document.getElementById('form-submit'),
    statNumbers: document.querySelectorAll('.stat-number'),
    skillProgress: document.querySelectorAll('.skill-progress')
  };

  /* =============================================
     LOADING SCREEN & PAGE INIT
     ============================================= */
  function initLoadingScreen() {
    window.addEventListener('load', () => {
      setTimeout(() => {
        DOM.loadingScreen.classList.add('hidden');
        DOM.body.classList.add('page-loaded', 'reveal-ready');
      }, 600);
    });
  }

  /* =============================================
     THEME TOGGLE (Dark / Light Mode)
     ============================================= */
  function initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    DOM.html.setAttribute('data-theme', savedTheme);

    DOM.themeToggle.addEventListener('click', () => {
      const current = DOM.html.getAttribute('data-theme');
      const next = current === 'light' ? 'dark' : 'light';
      DOM.html.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
      updateParticlesTheme(next);
    });
  }

  /* =============================================
     SCROLL PROGRESS BAR
     ============================================= */
  function initScrollProgress() {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      DOM.scrollProgress.style.width = progress + '%';
    }, { passive: true });
  }

  /* =============================================
     STICKY NAV & ACTIVE LINK HIGHLIGHT
     ============================================= */
  function initNavigation() {
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;

      // Sticky nav shadow
      DOM.mainNav.classList.toggle('scrolled', scrollY > 50);

      // Back to top visibility
      DOM.backToTop.classList.toggle('visible', scrollY > 400);

      // Active nav link
      let current = '';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          current = section.getAttribute('id');
        }
      });

      DOM.navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
          link.classList.add('active');
        }
      });
    }, { passive: true });

    // Smooth scroll for nav links
    DOM.navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            // Close mobile menu
            const navCollapse = document.getElementById('navbarNav');
            if (navCollapse.classList.contains('show')) {
              bootstrap.Collapse.getInstance(navCollapse)?.hide();
            }
          }
        }
      });
    });

    // Back to top
    DOM.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =============================================
     TYPING ANIMATION
     ============================================= */
  function initTypingEffect() {
    const { strings, typeSpeed, backSpeed, backDelay, startDelay } = CONFIG.typing;
    let stringIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentString = strings[stringIndex];

      if (isDeleting) {
        DOM.typedText.textContent = currentString.substring(0, charIndex - 1);
        charIndex--;
      } else {
        DOM.typedText.textContent = currentString.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? backSpeed : typeSpeed;

      if (!isDeleting && charIndex === currentString.length) {
        delay = backDelay;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        stringIndex = (stringIndex + 1) % strings.length;
        delay = 400;
      }

      setTimeout(type, delay);
    }

    setTimeout(type, startDelay);
  }

  /* =============================================
     AOS ANIMATIONS
     ============================================= */
  function initAOS() {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    });
  }

  /* =============================================
     PARTICLES.JS HERO BACKGROUND
     ============================================= */
  function initParticles() {
    if (typeof particlesJS === 'undefined') return;

    const isDark = DOM.html.getAttribute('data-theme') === 'dark';

    particlesJS('particles-js', {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 900 } },
        color: { value: isDark ? '#6366F1' : '#4F46E5' },
        shape: { type: 'circle' },
        opacity: { value: 0.35, random: true },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 150,
          color: isDark ? '#8B5CF6' : '#06B6D4',
          opacity: 0.2,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: 'none',
          random: true,
          out_mode: 'out'
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.4 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  }

  function updateParticlesTheme(theme) {
    const canvas = document.querySelector('#particles-js canvas');
    if (canvas) {
      canvas.remove();
      initParticles();
    }
  }

  /* =============================================
     ANIMATED COUNTERS (Statistics)
     ============================================= */
  function initCounters() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    DOM.statNumbers.forEach((el) => observer.observe(el));
  }

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const isDecimal = el.dataset.decimal === 'true';
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = isDecimal ? target.toFixed(1) : target;
      }
    }

    requestAnimationFrame(update);
  }

  /* =============================================
     SKILL PROGRESS BARS
     ============================================= */
  function initSkillBars() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bars = entry.target.querySelectorAll('.skill-progress');
          bars.forEach((bar) => {
            const width = bar.dataset.width;
            setTimeout(() => {
              bar.style.width = width + '%';
            }, 200);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.skill-card').forEach((card) => observer.observe(card));
  }

  /* =============================================
     LAZY LOADING IMAGES
     ============================================= */
  function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
            }
            img.classList.add('loaded');
            imageObserver.unobserve(img);
          }
        });
      });

      lazyImages.forEach((img) => imageObserver.observe(img));
    }
  }

  /* =============================================
     EMAILJS CONTACT FORM
     ============================================= */
  function initContactForm() {
    if (typeof emailjs !== 'undefined' && CONFIG.emailjs.publicKey !== 'YOUR_PUBLIC_KEY') {
      emailjs.init(CONFIG.emailjs.publicKey);
    }

    DOM.contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!validateForm()) return;

      const btnText = DOM.formSubmit.querySelector('.btn-text');
      const btnLoading = DOM.formSubmit.querySelector('.btn-loading');

      btnText.classList.add('d-none');
      btnLoading.classList.remove('d-none');
      DOM.formSubmit.disabled = true;
      hideFeedback();

      // Check if EmailJS is configured
      if (CONFIG.emailjs.publicKey === 'YOUR_PUBLIC_KEY') {
        showFeedback('EmailJS is not configured yet. Please update credentials in js/script.js', 'error');
        resetSubmitButton(btnText, btnLoading);
        return;
      }

      try {
        await emailjs.send(
          CONFIG.emailjs.serviceId,
          CONFIG.emailjs.templateId,
          {
            from_name: document.getElementById('form-name').value,
            from_email: document.getElementById('form-email').value,
            subject: document.getElementById('form-subject').value,
            message: document.getElementById('form-message').value
          }
        );

        showFeedback('Message sent successfully! I\'ll get back to you soon.', 'success');
        DOM.contactForm.reset();
      } catch (error) {
        console.error('EmailJS Error:', error);
        showFeedback('Failed to send message. Please try again or email directly.', 'error');
      }

      resetSubmitButton(btnText, btnLoading);
    });
  }

  function validateForm() {
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !subject || !message) {
      showFeedback('Please fill in all fields.', 'error');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showFeedback('Please enter a valid email address.', 'error');
      return false;
    }

    return true;
  }

  function showFeedback(message, type) {
    DOM.formFeedback.textContent = message;
    DOM.formFeedback.className = 'form-feedback show ' + type;
  }

  function hideFeedback() {
    DOM.formFeedback.className = 'form-feedback';
  }

  function resetSubmitButton(btnText, btnLoading) {
    btnText.classList.remove('d-none');
    btnLoading.classList.add('d-none');
    DOM.formSubmit.disabled = false;
  }

  /* =============================================
     SMOOTH ANCHOR SCROLLING (All internal links)
     ============================================= */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* =============================================
     INITIALIZE ALL MODULES
     ============================================= */
  function init() {
    initLoadingScreen();
    initTheme();
    initScrollProgress();
    initNavigation();
    initTypingEffect();
    initAOS();
    initParticles();
    initCounters();
    initSkillBars();
    initLazyLoading();
    initContactForm();
    initSmoothScroll();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
