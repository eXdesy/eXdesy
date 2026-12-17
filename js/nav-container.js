/* NAV MENU */
const menuToggle = document.getElementById('navMenuWrapperToggle');
const bar = menuToggle.querySelectorAll('.nav-menu-wrapper-toggle-bar');
const barTop = menuToggle.querySelector('.nav-menu-wrapper-toggle-bar.top');
const barMiddle = menuToggle.querySelector('.nav-menu-wrapper-toggle-bar.middle');
const barBottom = menuToggle.querySelector('.nav-menu-wrapper-toggle-bar.bottom');

const navMenuContent = document.getElementById('navMenuContent');
const navMenuContentList = navMenuContent.querySelectorAll('.nav-menu-content-list li');
const navMenuContentOverlay = document.querySelector('.nav-menu-content-overlay');

const tl = gsap.timeline({ paused: true, reversed: true });
tl
  .to([barTop, barBottom], { width: '24px', duration: 0.22, ease: 'power2.out' }, 0)
  .to(menuToggle, { rotate: 90, backgroundColor: 'transparent', duration: 0.22, ease: 'power2.out' }, 0.04)
  .to(barTop, { rotate: 45, y: 8, duration: 0.22, ease: 'power2.out' }, 0.04)
  .to(barMiddle, { opacity: 0, duration: 0.18, ease: 'power2.out' }, 0.04)
  .to(barBottom, { rotate: -45, y: -8, duration: 0.22, ease: 'power2.out' }, 0.04)
  .to(bar, { backgroundColor: 'var(--black-color)', duration: 0.22, ease: 'power2.out' }, 0.04)
  .to(navMenuContent, {
    opacity: 1,
    visibility: 'visible',
    pointerEvents: 'auto',
    duration: 0.25,
    ease: 'power2.out'
  }, 0.08)
  .to(navMenuContentList, {
    opacity: 1,
    y: 0,
    stagger: 0.05,
    duration: 0.25,
    ease: 'power3.out'
  }, 0.12)
  .to(navMenuContentOverlay, {
    opacity: 1,
    pointerEvents: 'auto',
    duration: 0.25,
    onStart: () => {
      document.body.classList.add('overlay-open');
      menuToggle.setAttribute('aria-expanded', 'true');
      navMenuContent.setAttribute('aria-hidden', 'false');
    },
    ease: 'power2.out'
  }, 0.04);

tl.eventCallback('onReverseComplete', () => {
  document.body.classList.remove('overlay-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  navMenuContent.setAttribute('aria-hidden', 'true');
  if (navMenuContentOverlay) {
    navMenuContentOverlay.style.pointerEvents = 'none';
  }
});

function closeMenu() {
  if (!tl.reversed()) {
    tl.reverse();
  }
}

menuToggle.addEventListener('click', () => {
  tl.reversed() ? tl.play() : tl.reverse();
});

if (navMenuContentOverlay) {
  navMenuContentOverlay.addEventListener('click', closeMenu);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMenu();
  }
});

document.querySelectorAll('.nav-menu-content-list li a, .nav-menu-wrapper-button').forEach((el) => {
  el.addEventListener('click', closeMenu);
});

/* SCROLL PROGRESS BAR (rAF throttled) 
const scrollProgress = document.querySelector('.scroll-progress');
if (scrollProgress) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}
*/
/* HERO ENTRANCE */
if (typeof gsap !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.from('.home-title > *', {
    y: 22,
    opacity: 0,
    duration: 0.65,
    stagger: 0.08,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });
  gsap.from('.home-photo', {
    scale: 0.94,
    opacity: 0,
    duration: 0.75,
    delay: 0.1,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });
}
