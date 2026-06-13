/* ══════════════════════════════════════════
   MAKEUP BY KAJAL — JavaScript
══════════════════════════════════════════ */

// ── Navbar scroll effect ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

// ── Hamburger mobile menu ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
// Close on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ── Smooth scroll for nav links ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── Animated counters ──
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  if (isNaN(target)) return;
  const duration = 1800;
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString();
  };
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num[data-target]').forEach(el => counterObserver.observe(el));

// ── Scroll reveal ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// Add reveal classes to elements
function addRevealClass(selector, delay = '') {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    if (delay) el.classList.add(`reveal-delay-${(i % 5) + 1}`);
    revealObserver.observe(el);
  });
}
addRevealClass('.service-card', true);
addRevealClass('.portfolio-item', true);
addRevealClass('.contact-card', true);
addRevealClass('.about-text-col', false);
addRevealClass('.about-image-col', false);
addRevealClass('.section-header', false);

// ── Portfolio Filter ──
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    portfolioItems.forEach(item => {
      const cat = item.dataset.cat;
      if (filter === 'all' || cat === filter) {
        item.style.display = '';
        item.style.animation = 'fadeIn 0.4s ease both';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ── Testimonials Slider ──
const track = document.getElementById('testimonial-track');
const cards = document.querySelectorAll('.testimonial-card');
const dotsContainer = document.getElementById('slider-dots');
let currentIndex = 0;
const isMobile = () => window.innerWidth <= 768;
const visibleCount = () => isMobile() ? 1 : 2;

// Build dots
cards.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.classList.add('dot');
  if (i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(dot);
});

function goTo(index) {
  const total = cards.length;
  const visible = visibleCount();
  const maxIndex = total - visible;
  currentIndex = Math.max(0, Math.min(index, maxIndex));

  const cardWidth = cards[0].offsetWidth + 24; // gap
  track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentIndex);
  });
}

document.getElementById('prev-btn').addEventListener('click', () => goTo(currentIndex - 1));
document.getElementById('next-btn').addEventListener('click', () => goTo(currentIndex + 1));

// Auto-play slider
let sliderAuto = setInterval(() => {
  const maxIndex = cards.length - visibleCount();
  goTo(currentIndex >= maxIndex ? 0 : currentIndex + 1);
}, 5000);

document.getElementById('testimonials-slider').addEventListener('mouseenter', () => clearInterval(sliderAuto));
document.getElementById('testimonials-slider').addEventListener('mouseleave', () => {
  sliderAuto = setInterval(() => {
    const maxIndex = cards.length - visibleCount();
    goTo(currentIndex >= maxIndex ? 0 : currentIndex + 1);
  }, 5000);
});

window.addEventListener('resize', () => goTo(currentIndex));

// ── Contact Form → WhatsApp ──
function handleFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('form-name').value.trim();
  const phone = document.getElementById('form-phone').value.trim();
  const service = document.getElementById('form-service').value;
  const date = document.getElementById('form-date').value;
  const msg = document.getElementById('form-msg').value.trim();

  let message = `Hi Kajal! 👋 I'd like to book a session.\n\n`;
  message += `*Name:* ${name}\n`;
  message += `*Phone:* ${phone}\n`;
  message += `*Service:* ${service}\n`;
  if (date) message += `*Preferred Date:* ${new Date(date).toLocaleDateString('en-IN', {day:'numeric', month:'long', year:'numeric'})}\n`;
  if (msg) message += `*Message:* ${msg}`;

  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/919320424990?text=${encoded}`, '_blank');

  // Visual feedback
  const btn = document.getElementById('form-submit-btn');
  btn.textContent = '✓ Opening WhatsApp...';
  btn.style.opacity = '0.8';
  setTimeout(() => {
    btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg> Send via WhatsApp`;
    btn.style.opacity = '1';
  }, 3000);
}

// ── Parallax subtle effect on hero ──
const heroBg = document.querySelector('.hero-bg-img');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroBg.style.transform = `scale(1.08) translateY(${scrolled * 0.2}px)`;
    }
  }, { passive: true });
}

// ── Active nav link on scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinksList = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinksList.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--gold)';
    }
  });
}, { passive: true });

console.log('%cMakeup by Kajal 💄', 'font-size:20px; color:#c9a84c; font-weight:bold');
console.log('%cProfessional MUA & Hairstylist', 'font-size:14px; color:#888');
