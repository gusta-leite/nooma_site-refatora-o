gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

const ST = { toggleActions: 'play none none reverse' };

// Cancel the existing .reveal CSS animation and reset visibility.
// Containers with .reveal stay visible (opacity:1); GSAP's immediateRender
// will instantly hide only the elements it directly targets.
document.querySelectorAll('.reveal').forEach(el => {
  el.style.animation = 'none';
  el.style.opacity = '1';
});

// ─── HERO (above fold) ───────────────────────────────────────────────────────

gsap.from('.hero__badge', { y: -20, opacity: 0, duration: 0.5, ease: 'power2.out', delay: 0.1 });
gsap.from('.hero__title', { y: 64, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.25 });
gsap.from('.hero__desc', { y: 32, opacity: 0, duration: 0.8, ease: 'power2.out', delay: 0.5 });
gsap.from('.case-hero__chip', { y: 20, opacity: 0, duration: 0.6, ease: 'back.out(1.4)', delay: 0.7 });

// ─── SCROLL ANIMATIONS ───────────────────────────────────────────────────────

window.addEventListener('load', () => {

  // Section heads — h2 then subtitle
  document.querySelectorAll('.section-head').forEach(el => {
    const h2 = el.querySelector('h2');
    const sub = el.querySelector('p');
    const tl = gsap.timeline({ scrollTrigger: { ...ST, trigger: el, start: 'top 84%' } });
    if (h2) tl.from(h2, { y: 48, opacity: 0, duration: 0.8, ease: 'power3.out' });
    if (sub) tl.from(sub, { y: 24, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.4');
  });

  // Pillar cards — individual trigger per card
  document.querySelectorAll('.pillar-card').forEach(el => {
    gsap.from(el, {
      y: 40, opacity: 0, duration: 0.65, ease: 'power2.out',
      scrollTrigger: { ...ST, trigger: el, start: 'top 88%' },
    });
  });

  // VS section — left / bubble / right
  gsap.from('.vs-card--neg', {
    x: -48, opacity: 0, duration: 0.75, ease: 'power2.out',
    scrollTrigger: { ...ST, trigger: '.vs-wrap', start: 'top 82%' }
  });
  gsap.from('.vs-bubble-wrap', {
    scale: 0.6, opacity: 0, duration: 0.6, ease: 'back.out(1.5)',
    scrollTrigger: { ...ST, trigger: '.vs-wrap', start: 'top 82%' }
  });
  gsap.from('.vs-card--pos', {
    x: 48, opacity: 0, duration: 0.75, ease: 'power2.out',
    scrollTrigger: { ...ST, trigger: '.vs-wrap', start: 'top 82%' }
  });

  // Stat cards
  gsap.from('.stat-card', {
    y: 48, opacity: 0, duration: 0.65, ease: 'power2.out', stagger: 0.1,
    scrollTrigger: { ...ST, trigger: '.stats-strip', start: 'top 84%' },
  });

  // CTA card
  gsap.from('.cta-card', {
    y: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { ...ST, trigger: '.cta-wrap', start: 'top 84%' },
  });

  // Footer wordmark
  gsap.from('.footer-wordmark', {
    y: 48, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { ...ST, trigger: '.footer-wordmark', start: 'top 92%' },
  });

  ScrollTrigger.refresh();
});
