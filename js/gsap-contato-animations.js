gsap.registerPlugin(ScrollTrigger);

// ─── LENIS SMOOTH SCROLL ─────────────────────────────────────────────────────
const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, easing: (t) => 1 - Math.pow(1 - t, 4) });

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

const ST = { toggleActions: 'play none none reverse' };

document.querySelectorAll('.reveal').forEach(el => {
  el.style.animation = 'none';
  el.style.opacity = '1';
});

// ─── HERO (above fold) ───────────────────────────────────────────────────────

gsap.from('.hero__badge', { y: -20, opacity: 0, duration: 0.5, ease: 'power2.out', delay: 0.1 });
gsap.from('.contato-hero__title', { y: 64, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.25 });
gsap.from('.hero__desc', { y: 32, opacity: 0, duration: 0.8, ease: 'power2.out', delay: 0.5 });

// ─── SCROLL ANIMATIONS ───────────────────────────────────────────────────────

window.addEventListener('load', () => {

  // Form card — slides from left
  gsap.from('.form-card-large', {
    x: -48, opacity: 0, duration: 0.85, ease: 'power2.out',
    scrollTrigger: { ...ST, trigger: '.apply-grid', start: 'top 84%' },
  });

  // Info block — slides from right, same trigger
  gsap.from('.info-block', {
    x: 48, opacity: 0, duration: 0.85, ease: 'power2.out',
    scrollTrigger: { ...ST, trigger: '.apply-grid', start: 'top 84%' },
  });

  // Direct block — own trigger
  gsap.from('.direct-block', {
    x: 48, opacity: 0, duration: 0.75, ease: 'power2.out',
    scrollTrigger: { ...ST, trigger: '.direct-block', start: 'top 88%' },
  });

  // Footer wordmark
  gsap.from('.footer-wordmark', {
    y: 48, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { ...ST, trigger: '.footer-wordmark', start: 'top 92%' },
  });

  ScrollTrigger.refresh();
});
