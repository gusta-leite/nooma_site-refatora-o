gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ─── LENIS SMOOTH SCROLL ─────────────────────────────────────────────────────
const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

window.smoothScrollTo = function (target, offsetY = 0) {
  lenis.scrollTo(target, { offset: -offsetY, duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
};

const ST_DEFAULTS = { toggleActions: 'play none none reverse' };

// Disables CSS `transition: all` before GSAP sets its initial state, restores it
// only after the LAST element in a stagger group completes (not the first).
function fromNoTransition(selector, fromProps, stProps) {
  const els = document.querySelectorAll(selector);
  if (!els.length) return;
  els.forEach(el => { el.style.transition = 'none'; });

  let done = 0;
  const props = {
    ...fromProps,
    onComplete() {
      if (++done >= els.length) {
        done = 0;
        els.forEach(el => el.style.removeProperty('transition'));
      }
    },
  };
  if (stProps) props.scrollTrigger = { ...ST_DEFAULTS, ...stProps };
  gsap.from(els, props);
}

// ─── HERO (above the fold — run immediately, delay-based) ────────────────────

gsap.from('.hero-badge',       { y: -24, opacity: 0, duration: 0.6, ease: 'power2.out', delay: 0.1 });
gsap.from('.hero-title',       { y: 64,  opacity: 0, duration: 1,   ease: 'power3.out', delay: 0.25 });
gsap.from('.hero-description', { y: 32,  opacity: 0, duration: 0.8, ease: 'power2.out', delay: 0.5 });
gsap.from('.metric-pill',      { y: 24,  opacity: 0, scale: 0.92, duration: 0.6, ease: 'back.out(1.6)', stagger: 0.1, delay: 0.65 });

// Buttons have transition:all — disable before GSAP sets initial state
fromNoTransition('.hero-actions > *',
  { y: 24, opacity: 0, duration: 0.6, ease: 'power2.out', stagger: 0.12, delay: 0.82 }
);

// ─── SCROLL ANIMATIONS ───────────────────────────────────────────────────────

window.addEventListener('load', () => {

  // Feature cards — transition:all
  fromNoTransition('.feature-card-balanced',
    { y: 60, opacity: 0, duration: 0.75, ease: 'power2.out', stagger: 0.13 },
    { trigger: '.feature-grid-simple', start: 'top 82%' }
  );

  // Section headers
  document.querySelectorAll('.section-header-modern, .section-header').forEach((header) => {
    const badge = header.querySelector('.section-badge');
    const h2    = header.querySelector('h2');
    const sub   = header.querySelector('.section-subtitle, p');

    const tl = gsap.timeline({ scrollTrigger: { ...ST_DEFAULTS, trigger: header, start: 'top 84%' } });
    if (badge) tl.from(badge, { y: 20, opacity: 0, duration: 0.5,  ease: 'power2.out' });
    if (h2)    tl.from(h2,    { y: 56, opacity: 0, duration: 0.85, ease: 'power3.out' }, badge ? '-=0.25' : 0);
    if (sub)   tl.from(sub,   { y: 24, opacity: 0, duration: 0.6,  ease: 'power2.out' }, '-=0.45');
  });

  // Case cards — transition:all
  fromNoTransition('.case-card',
    { y: 56, opacity: 0, duration: 0.75, ease: 'power2.out', stagger: 0.15 },
    { trigger: '.cases-grid', start: 'top 82%' }
  );

  // About paragraphs
  gsap.from('.about-content p', {
    y: 32, opacity: 0, duration: 0.7, ease: 'power2.out', stagger: 0.14,
    scrollTrigger: { ...ST_DEFAULTS, trigger: '.about-content', start: 'top 82%' },
  });

  // Pillar cards — transition:all
  fromNoTransition('.pillar-card',
    { y: 64, opacity: 0, duration: 0.75, ease: 'power2.out', stagger: 0.12 },
    { trigger: '.pillars-grid', start: 'top 80%' }
  );

  // Solutions rows
  gsap.from('.solution-row', {
    x: -48, opacity: 0, duration: 0.75, ease: 'power2.out', stagger: 0.11,
    scrollTrigger: { ...ST_DEFAULTS, trigger: '.solutions-list', start: 'top 82%' },
  });

  // Technology: pinned horizontal scroll + scale (desktop) / carousel (mobile)
  const techSection  = document.querySelector('.technology');
  const techBox      = document.querySelector('.tech-stack-sections');
  const techTrack    = document.querySelector('.tech-scroll-track');

  if (techSection && techBox && techTrack) {
    const techHeader    = techSection.querySelector('.section-header-modern');
    const techPhilosophy = techSection.querySelector('.tech-philosophy');

    const getTrackX = () => {
      const pl = parseFloat(getComputedStyle(techBox).paddingLeft);
      return -(techTrack.scrollWidth - (techBox.clientWidth - pl)) * 1.2;
    };

    gsap.matchMedia().add('(min-width: 769px)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: techSection,
          pin: true,
          start: 'top top',
          end: () => `+=${Math.abs(getTrackX()) + 300}`,
          scrub: 1.5,
          invalidateOnRefresh: true,
        },
      });

      // Final visual width = 90vw; scale is computed so it's always exact
      const getFinalScale = () => (window.innerWidth * 0.9) / techBox.offsetWidth;

      // As the card scales from centre, it visually expands (s-1)*H/2 upward and downward.
      // Move header up and philosophy down by the same amount so the visual gaps are constant.
      const getGapComp = () => (getFinalScale() - 1) * techBox.offsetHeight / 2;

      tl.to(techTrack,    { x: getTrackX,              ease: 'power1.inOut' });
      tl.to(techBox,      { scale: getFinalScale,        ease: 'power1.inOut' }, 0);
      tl.to(techHeader,   { y: () => -getGapComp(),      ease: 'power1.inOut' }, 0);
      tl.to(techPhilosophy, { y: getGapComp,             ease: 'power1.inOut' }, 0);

      return () => {
        gsap.set([techTrack, techBox, techHeader, techPhilosophy], { clearProps: 'transform' });
      };
    });
  }

  // Audience logos
  gsap.from('.audience-logo-cell', {
    scale: 0.8, opacity: 0, duration: 0.5, ease: 'back.out(1.3)', stagger: 0.045,
    scrollTrigger: { ...ST_DEFAULTS, trigger: '.audience-logo-grid', start: 'top 84%' },
  });

  // Audience features header
  gsap.timeline({ scrollTrigger: { ...ST_DEFAULTS, trigger: '.audience-features-header', start: 'top 84%' } })
    .from('.audience-features-header h2', { y: 56, opacity: 0, duration: 0.85, ease: 'power3.out' })
    .from('.audience-features-header p',  { y: 24, opacity: 0, duration: 0.6,  ease: 'power2.out' }, '-=0.4');

  // Audience cards — transition:all
  fromNoTransition('.audience-card-modern',
    { y: 44, opacity: 0, duration: 0.7, ease: 'power2.out', stagger: 0.1 },
    { trigger: '.audience-grid-modern', start: 'top 84%' }
  );

  // Audience quote
  gsap.from('.audience-quote-card', {
    y: 32, opacity: 0, duration: 0.7, ease: 'power2.out',
    scrollTrigger: { ...ST_DEFAULTS, trigger: '.audience-quote-card', start: 'top 90%' },
  });

  // CTA — re-disable transition at the start of each forward play via .call()
  const ctaBtnEls = document.querySelectorAll('.btn-cta-modern');
  ctaBtnEls.forEach(el => { el.style.transition = 'none'; });
  gsap.timeline({ scrollTrigger: { ...ST_DEFAULTS, trigger: '.cta', start: 'top 80%' } })
    .call(() => ctaBtnEls.forEach(el => { el.style.transition = 'none'; }))
    .from('.cta-heading-small', { y: 28, opacity: 0, duration: 0.6, ease: 'power2.out' })
    .from('.cta-heading-big',   { y: 64, opacity: 0, duration: 0.9, ease: 'power3.out' }, '-=0.3')
    .from(ctaBtnEls,            { y: 24, opacity: 0, duration: 0.6, ease: 'back.out(1.5)' }, '-=0.4')
    .call(() => ctaBtnEls.forEach(el => el.style.removeProperty('transition')));

  // Footer wordmark
  gsap.from('.footer-wordmark', {
    y: 48, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { ...ST_DEFAULTS, trigger: '.footer-wordmark', start: 'top 92%' },
  });

  ScrollTrigger.refresh();
});
