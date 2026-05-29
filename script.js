// ── PRELOADER ──
document.body.style.overflow = 'hidden';

window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2200);
});

// ── PAGE PROGRESS BAR ──
const progressBar = document.getElementById('progressBar');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollTop / docHeight) * 100;
  progressBar.style.width = progress + '%';
});

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
  });
});

// ── DARK MODE TOGGLE ──
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark-mode');
  themeIcon.innerHTML = '&#9728;';
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  if (body.classList.contains('dark-mode')) {
    themeIcon.innerHTML = '&#9728;';
    localStorage.setItem('theme', 'dark');
  } else {
    themeIcon.innerHTML = '&#9790;';
    localStorage.setItem('theme', 'light');
  }
});

// ── HERO SLIDESHOW ──
const slides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

function nextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}

setInterval(nextSlide, 5000);

// ── COUNTING ANIMATION ──
function animateCount(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const steps = 60;
  const increment = target / steps;
  let current = 0;
  let step = 0;

  const timer = setInterval(() => {
    step++;
    current = Math.round(increment * step);
    if (step >= steps) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current;
  }, duration / steps);
}

let countStarted = false;

function checkCount() {
  if (countStarted) return;
  const stats = document.querySelector('.hero-stats');
  if (!stats) return;
  const rect = stats.getBoundingClientRect();
  if (rect.top < window.innerHeight) {
    countStarted = true;
    document.querySelectorAll('.stat-num').forEach(el => animateCount(el));
  }
}

window.addEventListener('scroll', checkCount);
setTimeout(checkCount, 2500);

// ── SCROLL REVEAL ──
const allReveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

allReveals.forEach(el => revealObserver.observe(el));

// ── BACK TO TOP ──
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── TESTIMONIALS SLIDER ──
const track = document.getElementById('testimonialsTrack');
const cards = document.querySelectorAll('.testimonial-card');
const dotsContainer = document.getElementById('testimonialsDots');
const tPrev = document.getElementById('tPrev');
const tNext = document.getElementById('tNext');

let currentTestimonial = 0;
let testimonialsPerView = window.innerWidth <= 768 ? 1 : 2;
const totalTestimonials = cards.length;
const maxIndex = totalTestimonials - testimonialsPerView;

// Create dots
cards.forEach((_, i) => {
  if (i <= maxIndex) {
    const dot = document.createElement('button');
    dot.classList.add('t-dot');
    if (i === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', 'Testimonial ' + (i + 1));
    dot.addEventListener('click', () => goToTestimonial(i));
    dotsContainer.appendChild(dot);
  }
});

function updateDots() {
  document.querySelectorAll('.t-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentTestimonial);
  });
}

function goToTestimonial(index) {
  currentTestimonial = Math.max(0, Math.min(index, maxIndex));
  const cardWidth = cards[0].offsetWidth + 24;
  track.style.transform = `translateX(-${currentTestimonial * cardWidth}px)`;
  updateDots();
}

tPrev.addEventListener('click', () => {
  goToTestimonial(currentTestimonial - 1);
});

tNext.addEventListener('click', () => {
  goToTestimonial(currentTestimonial + 1);
});

// Auto slide testimonials
let testimonialAuto = setInterval(() => {
  const next = currentTestimonial >= maxIndex ? 0 : currentTestimonial + 1;
  goToTestimonial(next);
}, 6000);

// Pause on hover
track.addEventListener('mouseenter', () => clearInterval(testimonialAuto));
track.addEventListener('mouseleave', () => {
  testimonialAuto = setInterval(() => {
    const next = currentTestimonial >= maxIndex ? 0 : currentTestimonial + 1;
    goToTestimonial(next);
  }, 6000);
});

// Touch swipe support
let touchStartX = 0;

track.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });

track.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    if (diff > 0) {
      goToTestimonial(currentTestimonial + 1);
    } else {
      goToTestimonial(currentTestimonial - 1);
    }
  }
});

// Update on resize
window.addEventListener('resize', () => {
  testimonialsPerView = window.innerWidth <= 768 ? 1 : 2;
  goToTestimonial(0);
});

// ── LIGHTBOX ──
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const portfolioItems = document.querySelectorAll('.portfolio-item');
let currentLightboxIndex = 0;

function openLightbox(index) {
  currentLightboxIndex = index;
  const item = portfolioItems[index];
  const img = item.querySelector('img');
  const caption = item.getAttribute('data-caption');
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = caption || '';
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function showPrev() {
  currentLightboxIndex = (currentLightboxIndex - 1 + portfolioItems.length) % portfolioItems.length;
  openLightbox(currentLightboxIndex);
}

function showNext() {
  currentLightboxIndex = (currentLightboxIndex + 1) % portfolioItems.length;
  openLightbox(currentLightboxIndex);
}

portfolioItems.forEach((item, index) => {
  item.addEventListener('click', () => openLightbox(index));
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrev);
lightboxNext.addEventListener('click', showNext);

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === 'ArrowRight') showNext();
});

// ── NAVBAR SCROLL STYLE ──
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.style.background = 'rgba(10, 22, 40, 1)';
  } else {
    nav.style.background = 'rgba(10, 22, 40, 0.95)';
  }
});

// ── ACTIVE NAV LINK ON SCROLL ──
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector('.nav-links a[href="#' + sectionId + '"]');
    if (navLink) {
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        navLink.classList.add('active');
      }
    }
  });
});

// ── CONTACT FORM ──
const form = document.querySelector('.contact-form form');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('.form-submit');
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    const data = new FormData(form);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.background = '#22c55e';
        form.reset();
        setTimeout(() => {
          submitBtn.textContent = 'Send Message';
          submitBtn.style.background = '';
          submitBtn.disabled = false;
        }, 4000);
      } else {
        submitBtn.textContent = 'Failed. Try Again.';
        submitBtn.style.background = '#ef4444';
        submitBtn.disabled = false;
      }
    } catch (error) {
      submitBtn.textContent = 'Failed. Try Again.';
      submitBtn.style.background = '#ef4444';
      submitBtn.disabled = false;
    }
  });
}