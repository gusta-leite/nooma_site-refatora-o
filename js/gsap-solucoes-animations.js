gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

const ST = { toggleActions: 'play none none reverse' };

function fromNoTransition(selector, fromProps, stProps) {
  const els = document.querySelectorAll(selector);
  if (!els.length) return;
  els.forEach(el => { el.style.transition = 'none'; });
  let done = 0;
  const props = {
    ...fromProps,
    onComplete() {
      if (++done >= els.length) { done = 0; els.forEach(el => el.style.removeProperty('transition')); }
    },
  };
  if (stProps) props.scrollTrigger = { ...ST, ...stProps };
  gsap.from(els, props);
}

// Cancel .reveal CSS animations
document.querySelectorAll('.reveal').forEach(el => {
  el.style.animation = 'none';
  el.style.opacity = '1';
});

// ─── HERO (above fold) ───────────────────────────────────────────────────────

gsap.from('.hero__badge', { y: -20, opacity: 0, duration: 0.5, ease: 'power2.out', delay: 0.1 });
gsap.from('.hero__title', { y: 64, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.25 });
gsap.from('.hero__desc', { y: 32, opacity: 0, duration: 0.8, ease: 'power2.out', delay: 0.5 });
gsap.from('.metric-pill', { y: 24, opacity: 0, scale: 0.92, duration: 0.6, ease: 'back.out(1.6)', stagger: 0.1, delay: 0.65 });
// .btn has transition:all
fromNoTransition('.hero__actions > *',
  { y: 24, opacity: 0, duration: 0.6, ease: 'power2.out', stagger: 0.12, delay: 0.85 }
);

// ─── SCROLL ANIMATIONS ───────────────────────────────────────────────────────

window.addEventListener('load', () => {

  // Section heads
  document.querySelectorAll('.section-head').forEach(el => {
    const pill = el.querySelector('.section-pill');
    const h2 = el.querySelector('h2');
    const sub = el.querySelector('.section-subtitle, p');
    const tl = gsap.timeline({ scrollTrigger: { ...ST, trigger: el, start: 'top 84%' } });
    if (pill) tl.from(pill, { y: 16, opacity: 0, duration: 0.5, ease: 'power2.out' });
    if (h2) tl.from(h2, { y: 48, opacity: 0, duration: 0.8, ease: 'power3.out' }, pill ? '-=0.25' : 0);
    if (sub) tl.from(sub, { y: 24, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.4');
  });

  // Solution cards — transition:all, individual triggers
  document.querySelectorAll('.solution-card').forEach(el => {
    el.style.transition = 'none';
    gsap.from(el, {
      y: 56, opacity: 0, duration: 0.75, ease: 'power2.out',
      onComplete() { el.style.removeProperty('transition'); },
      scrollTrigger: { ...ST, trigger: el, start: 'top 88%' },
    });
  });

  // Compare table
  gsap.from('.compare', {
    y: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { ...ST, trigger: '.compare', start: 'top 84%' },
  });

  // Pillar cards — transition:all, individual triggers
  document.querySelectorAll('.pillar-card').forEach(el => {
    el.style.transition = 'none';
    gsap.from(el, {
      y: 48, opacity: 0, duration: 0.7, ease: 'power2.out',
      onComplete() { el.style.removeProperty('transition'); },
      scrollTrigger: { ...ST, trigger: el, start: 'top 88%' },
    });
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
