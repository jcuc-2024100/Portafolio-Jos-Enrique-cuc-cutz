document.addEventListener('DOMContentLoaded', () => {

  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const storedTheme = localStorage.getItem('portfolio-theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  };

  applyTheme(storedTheme || (prefersLight ? 'light' : 'dark'));

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('is-open');
    navLinks.classList.toggle('is-open');
  });

  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('is-open');
      navLinks.classList.remove('is-open');
    });
  });

  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 10px 30px rgba(2, 6, 20, 0.35)';
    } else {
      navbar.style.boxShadow = 'none';
    }

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = progress + '%';

    if (window.scrollY > 600) {
      backToTop.classList.add('is-visible');
    } else {
      backToTop.classList.remove('is-visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const sections = document.querySelectorAll('main section[id]');
  const navLinkMap = new Map();
  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    navLinkMap.set(link.getAttribute('href').slice(1), link);
  });

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = navLinkMap.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinkMap.forEach((l) => l.classList.remove('is-active'));
          link.classList.add('is-active');
        }
      });
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  );
  sections.forEach((section) => sectionObserver.observe(section));

  const magneticEls = document.querySelectorAll('.magnetic');
  magneticEls.forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${relX * 0.25}px, ${relY * 0.4}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0, 0)';
    });
  });

  const spotlightEls = document.querySelectorAll(
    '.stack-card, .skill-card, .contact-card, .about-text'
  );
  spotlightEls.forEach((el) => {
    el.classList.add('spotlight-card');
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--mx', x + '%');
      el.style.setProperty('--my', y + '%');
    });
  });

  const counters = document.querySelectorAll('.stat-num[data-count-to]');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.countTo, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1400;
        const start = performance.now();

        const tick = (now) => {
          const elapsed = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - elapsed, 3);
          const value = Math.round(target * eased);
          el.textContent = value + suffix;
          if (elapsed < 1) {
            requestAnimationFrame(tick);
          }
        };
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((el) => counterObserver.observe(el));

  const barFills = document.querySelectorAll('.stack-bar-fill');
  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          fill.style.width = fill.dataset.percent + '%';
          barObserver.unobserve(fill);
        }
      });
    },
    { threshold: 0.4 }
  );
  barFills.forEach((fill) => barObserver.observe(fill));

  const revealTargets = document.querySelectorAll(
    '.about-photo, .about-text, .stack-card, .skill-card, .contact-card'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach((el) => observer.observe(el));

  const yearEl = document.getElementById('year');
  yearEl.textContent = new Date().getFullYear();

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const terminalText = document.getElementById('terminalText');
  const codeLines = [
    "npm run build",
    "console.log('hola mundo');",
    "git commit -m 'mejoras UI'",
    "SELECT * FROM proyectos;",
    "function crear() { return true; }",
  ];

  if (terminalText) {
    if (prefersReducedMotion) {
      terminalText.textContent = codeLines[0];
    } else {
      let lineIndex = 0;
      let charIndex = 0;
      let deleting = false;

      const typeLoop = () => {
        const currentLine = codeLines[lineIndex];

        if (!deleting) {
          charIndex++;
          terminalText.textContent = currentLine.slice(0, charIndex);
          if (charIndex === currentLine.length) {
            deleting = true;
            setTimeout(typeLoop, 1600);
            return;
          }
          setTimeout(typeLoop, 55);
        } else {
          charIndex--;
          terminalText.textContent = currentLine.slice(0, charIndex);
          if (charIndex === 0) {
            deleting = false;
            lineIndex = (lineIndex + 1) % codeLines.length;
            setTimeout(typeLoop, 400);
            return;
          }
          setTimeout(typeLoop, 25);
        }
      };

      typeLoop();
    }
  }

});