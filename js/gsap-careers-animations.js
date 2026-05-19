gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, easing: (t) => 1 - Math.pow(1 - t, 4) });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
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

// ─── HERO (above fold) ───────────────────────────────────────────────────────

gsap.from('.hero-logo-badge', { y: -24, opacity: 0, duration: 0.6, ease: 'power2.out', delay: 0.1 });
gsap.from('.careers-hero h1', { y: 64, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.25 });
gsap.from('.careers-hero p', { y: 32, opacity: 0, duration: 0.8, ease: 'power2.out', delay: 0.5 });

// ─── SCROLL ANIMATIONS ───────────────────────────────────────────────────────

window.addEventListener('load', () => {

  // Section headers (shared pattern)
  document.querySelectorAll('.section-header-modern, .section-header').forEach((header) => {
    const badge = header.querySelector('.section-badge');
    const h2 = header.querySelector('h2');
    const sub = header.querySelector('.section-subtitle, p');
    const tl = gsap.timeline({ scrollTrigger: { ...ST, trigger: header, start: 'top 84%' } });
    if (badge) tl.from(badge, { y: 20, opacity: 0, duration: 0.5, ease: 'power2.out' });
    if (h2) tl.from(h2, { y: 56, opacity: 0, duration: 0.85, ease: 'power3.out' }, badge ? '-=0.25' : 0);
    if (sub) tl.from(sub, { y: 24, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.45');
  });

  // Value cards — transition:all
  fromNoTransition('.value-card',
    { y: 56, opacity: 0, duration: 0.75, ease: 'power2.out', stagger: 0.1 },
    { trigger: '.values-grid', start: 'top 82%' }
  );

  // Benefit cards — transition:all
  fromNoTransition('.benefit-card-modern',
    { y: 56, opacity: 0, duration: 0.75, ease: 'power2.out', stagger: 0.1 },
    { trigger: '.benefits-grid-modern', start: 'top 82%' }
  );

  // Position cards — transition:all
  fromNoTransition('.position-card-modern',
    { y: 56, opacity: 0, duration: 0.75, ease: 'power2.out', stagger: 0.12 },
    { trigger: '.positions-grid', start: 'top 82%' }
  );

  // Culture highlights — transition:all
  fromNoTransition('.culture-highlight',
    { x: -40, opacity: 0, duration: 0.7, ease: 'power2.out', stagger: 0.13 },
    { trigger: '.culture-content-modern', start: 'top 82%' }
  );

  gsap.from('.gather-workspace', {
    x: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { ...ST, trigger: '.culture-content-modern', start: 'top 82%' },
  });

  // Apply section
  gsap.from('.apply-form-modern', {
    x: -48, opacity: 0, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { ...ST, trigger: '.apply-grid-modern', start: 'top 82%' },
  });

  // Info cards — transition:all
  fromNoTransition('.info-card',
    { y: 36, opacity: 0, duration: 0.65, ease: 'power2.out', stagger: 0.1 },
    { trigger: '.apply-info-modern', start: 'top 84%' }
  );

  // Footer wordmark
  gsap.from('.footer-wordmark', {
    y: 48, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { ...ST, trigger: '.footer-wordmark', start: 'top 92%' },
  });

  ScrollTrigger.refresh();
});
