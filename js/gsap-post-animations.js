gsap.registerPlugin(ScrollTrigger);

const ST = { toggleActions: 'play none none reverse' };

// ─── ARTICLE HERO (above fold) ───────────────────────────────────────────────

gsap.from('.logo-pill',        { y: -20, opacity: 0, duration: 0.5, ease: 'power2.out', delay: 0.1 });
gsap.from('.article-category', { y: 16,  opacity: 0, duration: 0.5, ease: 'power2.out', delay: 0.25 });
gsap.from('.article-title',    { y: 56,  opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.4 });
gsap.from('.article-lead',     { y: 24,  opacity: 0, duration: 0.7, ease: 'power2.out', delay: 0.65 });
gsap.from('.article-meta',     { y: 16,  opacity: 0, duration: 0.5, ease: 'power2.out', delay: 0.85 });

// ─── SCROLL ANIMATIONS ───────────────────────────────────────────────────────

window.addEventListener('load', () => {

  // Prose headings — individual trigger per h2
  document.querySelectorAll('.prose h2').forEach(el => {
    gsap.from(el, {
      y: 32, opacity: 0, duration: 0.7, ease: 'power2.out',
      scrollTrigger: { ...ST, trigger: el, start: 'top 85%' },
    });
  });

  // Article CTA card
  gsap.from('.article-cta-card', {
    y: 48, opacity: 0, duration: 0.8, ease: 'power2.out',
    scrollTrigger: { ...ST, trigger: '.article-cta', start: 'top 84%' },
  });

  // Footer wordmark
  gsap.from('.footer-wordmark', {
    y: 48, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { ...ST, trigger: '.footer-wordmark', start: 'top 92%' },
  });

  ScrollTrigger.refresh();
});
