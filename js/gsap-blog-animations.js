gsap.registerPlugin(ScrollTrigger);

// Lenis smooth scroll + GSAP ScrollTrigger integration
const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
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

gsap.from('.hero-badge', { y: -24, opacity: 0, duration: 0.6, ease: 'power2.out', delay: 0.1 });
gsap.from('.hero-title', { y: 64, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.25 });
gsap.from('.hero-description', { y: 32, opacity: 0, duration: 0.8, ease: 'power2.out', delay: 0.5 });

// category-tag has transition:all — disable before GSAP sets initial state
fromNoTransition('.category-tag',
  { y: 16, opacity: 0, duration: 0.5, ease: 'back.out(1.4)', stagger: 0.07, delay: 0.7 }
);

// ─── SCROLL ANIMATIONS ───────────────────────────────────────────────────────

window.addEventListener('load', () => {

  // Blog cards — transition:all
  fromNoTransition('.blog-card',
    { y: 48, opacity: 0, duration: 0.75, ease: 'power2.out', stagger: 0.12 },
    { trigger: '.blog-grid', start: 'top 84%' }
  );

  // Newsletter
  gsap.from('.newsletter-content', {
    y: 40, opacity: 0, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { ...ST, trigger: '.newsletter-content', start: 'top 85%' },
  });

  // Footer wordmark
  gsap.from('.footer-wordmark', {
    y: 48, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { ...ST, trigger: '.footer-wordmark', start: 'top 92%' },
  });

  ScrollTrigger.refresh();
});
