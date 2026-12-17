/* SCROLL COLORS */
function initScrollColors() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const items = gsap.utils.toArray('.scroll ul li');
  const scrollArea = document.querySelector('.scroll');

  if (!scrollArea || items.length === 0) {
    return;
  }

  gsap.set(items, { opacity: (i) => (i !== 0 ? 0.25 : 1) });

  const dimmer = gsap.timeline()
    .to(items.slice(1), {
      opacity: 1,
      stagger: 0.5,
    })
    .to(
      items.slice(0, items.length - 1),
      {
        opacity: 0.25,
        stagger: 0.5,
      },
      0
    );

  ScrollTrigger.create({
    trigger: scrollArea,
    start: 'top center',
    end: 'bottom center',
    animation: dimmer,
    scrub: 0.25,
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initScrollColors, { once: true });
} else {
  initScrollColors();
}
