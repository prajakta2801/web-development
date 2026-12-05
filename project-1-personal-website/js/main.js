// Main JavaScript Module - ES6+

// ===================================
// Smooth Scroll Progress Indicator
// ===================================
class ScrollProgressIndicator {
  constructor() {
    this.createProgressBar();
    this.setupScrollListener();
    this.setupNavHighlight();
  }

  createProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      height: 3px;
      background-color: #3b82f6;
      width: 0%;
      z-index: 9999;
      transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    this.progressBar = progressBar;
  }

  setupScrollListener() {
    window.addEventListener('scroll', () => {
      const windowHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (window.scrollY / windowHeight) * 100;
      this.progressBar.style.width = `${scrolled}%`;
    });
  }

  setupNavHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id');
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    });
  }
}

// ===================================
// Smooth Anchor Scrolling
// ===================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    });
  });
}

// ===================================
// Fade-in Animation on Scroll
// ===================================
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px',
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const elements = document.querySelectorAll(
    '.edu-card, .achievement-card, .project-card, .timeline-item, .skill-category'
  );

  elements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
  });
}

// ===================================
// Navbar Background on Scroll
// ===================================
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });
}

// ===================================
// Dark Mode Toggle
function initDarkMode() {
  const btn = document.getElementById('darkModeBtn');
  if (!btn) return;

  // Check localStorage for dark mode preference, default to true
  const isDarkMode = localStorage.getItem('darkMode') !== 'false';

  if (isDarkMode) {
    document.body.classList.add('dark-mode');
    btn.textContent = '☀️';
    btn.style.background = '#f1f5f9';
    btn.style.color = '#0f172a';
  } else {
    document.body.classList.remove('dark-mode');
    btn.textContent = '🌙';
    btn.style.background = '#1e293b';
    btn.style.color = '#f1f5f9';
  }

  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isNowDark = document.body.classList.contains('dark-mode');

    // Save preference to localStorage
    localStorage.setItem('darkMode', isNowDark ? 'true' : 'false');

    if (isNowDark) {
      btn.textContent = '☀️';
      btn.style.background = '#f1f5f9';
      btn.style.color = '#0f172a';
    }
    else {
      btn.textContent = '🌙';
      btn.style.background = '#1e293b';
      btn.style.color = '#f1f5f9';
    }
  });
}

// ===================================
// Initialize All Features
// ===================================
document.addEventListener('DOMContentLoaded', () => {
  new ScrollProgressIndicator();
  initSmoothScroll();
  initScrollAnimations();
  initNavbarScroll();
  initDarkMode();

  console.log('Portfolio initialized successfully!');
});