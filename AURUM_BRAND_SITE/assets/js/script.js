/* AURUM - INTERACTION ENGINE */

gsap.registerPlugin(ScrollTrigger);

// -- LENIS SMOOTH SCROLL -----------------------------------------
const lenis = new Lenis({
  duration: 1.2,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});

gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
lenis.on('scroll', ScrollTrigger.update);

// -- PRE-HIDE GSAP-MANAGED ELEMENTS (prevent flash of unstyled) --
gsap.set('.story-content', { opacity: 0, x: -40 });
gsap.set('.story-img-wrap', { opacity: 0, clipPath: 'inset(0 100% 0 0)' });
gsap.set('.value-card', { opacity: 0, y: 35 });
gsap.set('.contact-item', { opacity: 0, y: 25 });

// -- HERO ENTRANCE (index.html only) -----------------------------
if (document.querySelector('.hero')) {
  gsap.set(['nav', '.hero-logo-large', '.tagline', '.tagline-sub', '.hero-footer'], { opacity: 0 });
  gsap.set('.hero-logo-large', { scale: 0.85, y: 15 });
  gsap.set(['.tagline', '.tagline-sub', '.hero-footer'], { y: 30 });
  gsap.set('nav', { y: -20 });

  const tl = gsap.timeline({ delay: 0.2 });
  tl.to('nav',              { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    .to('.hero-logo-large', { opacity: 1, scale: 1, y: 0, duration: 1.6, ease: 'power3.out' }, '-=0.4')
    .to('.tagline',         { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' }, '-=0.85')
    .to('.tagline-sub',     { opacity: 1, y: 0, duration: 0.8,  ease: 'power3.out' }, '-=0.5')
    .to('.hero-footer',     { opacity: 1, y: 0, duration: 0.8,  ease: 'power3.out' }, '-=0.4');
}

// -- PRODUCT GRID — CLIP-PATH STAGGER ----------------------------
document.querySelectorAll('.product-grid').forEach(grid => {
  const cards = grid.querySelectorAll('.product-card');
  gsap.from(cards, {
    scrollTrigger: { trigger: grid, start: 'top 82%' },
    opacity: 0,
    y: 55,
    clipPath: 'inset(0 0 25% 0)',
    duration: 1.05,
    ease: 'power3.out',
    stagger: 0.11,
    clearProps: 'clipPath',
  });
});

// -- 3D CARD TILT ON HOVER ----------------------------------------
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.08s ease, box-shadow 0.4s ease';
  });
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - 0.5;
    const y = (e.clientY - r.top)  / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s ease';
    card.style.transform = '';
    setTimeout(() => { card.style.transition = ''; }, 650);
  });
});

// -- STORY SECTION — CINEMATIC REVEAL ----------------------------
if (document.querySelector('.story-section')) {
  const st = { trigger: '.story-section', start: 'top 72%' };

  gsap.to('.story-content', {
    scrollTrigger: st,
    opacity: 1, x: 0,
    duration: 1.2, ease: 'power3.out',
  });

  gsap.to('.story-img-wrap', {
    scrollTrigger: st,
    opacity: 1,
    clipPath: 'inset(0 0% 0 0)',
    duration: 1.5, ease: 'power3.inOut',
    delay: 0.25,
    clearProps: 'clipPath',
  });
}

// -- VALUES GRID — STAGGER ----------------------------------------
if (document.querySelector('.values-grid')) {
  gsap.to('.value-card', {
    scrollTrigger: { trigger: '.values-grid', start: 'top 80%' },
    opacity: 1, y: 0,
    duration: 0.85, ease: 'power3.out',
    stagger: 0.12,
  });
}

// -- CONTACT ITEMS — STAGGER --------------------------------------
if (document.querySelector('.contact-grid')) {
  gsap.to('.contact-item', {
    scrollTrigger: { trigger: '.contact-grid', start: 'top 82%' },
    opacity: 1, y: 0,
    duration: 0.75, ease: 'power3.out',
    stagger: 0.1,
  });
}

// -- SIZE TABLE ROWS — STAGGER ------------------------------------
document.querySelectorAll('.size-table-block').forEach(block => {
  gsap.from(block.querySelectorAll('tr'), {
    scrollTrigger: { trigger: block, start: 'top 85%' },
    opacity: 0, x: -18,
    duration: 0.45, ease: 'power2.out',
    stagger: 0.025,
  });
});

// -- SCROLL REVEAL (section headers, footer-cta) -----------------
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// -- NAV SCROLL STATE ---------------------------------------------
const nav = document.querySelector('nav');
lenis.on('scroll', ({ scroll }) => {
  nav.classList.toggle('scrolled', scroll > 80);
});

// -- HERO PARALLAX ------------------------------------------------
const hero = document.querySelector('.hero');
if (hero) {
  hero.style.backgroundPosition = 'center 0px';
  lenis.on('scroll', ({ scroll }) => {
    if (scroll < window.innerHeight * 1.5) {
      hero.style.backgroundPosition = `center ${-scroll * 0.18}px`;
    }
  });
}

// -- SMOOTH SCROLL FOR ANCHOR LINKS ------------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      lenis.scrollTo(target, { offset: -80 });
    }
  });
});
