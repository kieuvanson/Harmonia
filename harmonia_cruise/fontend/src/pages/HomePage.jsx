import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import cruiseAngle from '../../images/cruise-angle.jpg';
import cruiseDeck from '../../images/cruise-deck.jpg';
import cruiseProfile from '../../images/cruise-profile.jpg';
import cruiseSide from '../../images/cruise-side.jpg';
import heroVideo from '../../images/2849-163375551_medium.mp4';
import heroMobileAngle from '../../images/hero-mobile-angle.webp';
import heroMobileDeck from '../../images/hero-mobile-deck.webp';
import heroMobileSide from '../../images/hero-mobile-side.webp';
import BookingSection from '../components/BookingSection.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { charterSteps, specifications, yachts } from '../data/homePageData.js';

const heroSlides = [
  {
    image: cruiseSide,
    mobileImage: heroMobileSide,
    alt: 'Du thuyền Harmonia màu trắng đang chạy giữa vịnh đá vôi Hạ Long ban ngày'
  },
  {
    image: cruiseAngle,
    mobileImage: heroMobileAngle,
    alt: 'Du thuyền Harmonia nhìn chéo từ phía trước'
  },
  {
    image: cruiseDeck,
    mobileImage: heroMobileDeck,
    alt: 'Toàn cảnh boong tàu Harmonia nhìn từ trên cao'
  }
];

const demoImages = [cruiseProfile, cruiseSide, cruiseAngle, cruiseDeck];

function getAlternateImage(image) {
  const imageIndex = demoImages.indexOf(image);
  return demoImages[(imageIndex + 1) % demoImages.length];
}

function HoverTransitionImage({ image, hoverImage, mobileImage, mobileHoverImage, alt, className }) {
  return (
    <div className={`group overflow-hidden brightness-[0.88] ${className}`}>
      <picture className="absolute inset-0">
        {mobileImage && <source media="(max-width: 767px)" srcSet={mobileImage} />}
        <img
          src={image}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-100 transition-opacity duration-[2600ms] ease-in-out group-hover:opacity-0 motion-reduce:transition-none"
        />
      </picture>
      <picture className="absolute inset-0">
        {mobileHoverImage && <source media="(max-width: 767px)" srcSet={mobileHoverImage} />}
        <img
          src={hoverImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-opacity duration-[2600ms] ease-in-out group-hover:opacity-100 motion-reduce:transition-none"
        />
      </picture>
    </div>
  );
}

function renderYachtName(name) {
  const match = name.match(/^(\D+)\s+(\d+)$/);
  if (!match) return name;

  return (
    <>
      {match[1]} <span className="font-numeral font-normal tabular-nums">{match[2]}</span>
    </>
  );
}

function getTodayDateInputValue() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${today.getFullYear()}-${month}-${day}`;
}

function HomePage() {
  const logoRef = useRef(null);
  const progressRef = useRef(null);
  const scrollAnimationRef = useRef(0);
  const [scrolled, setScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [heroImageIndex, setHeroImageIndex] = useState(0);
  const [charterRequest, setCharterRequest] = useState(null);
  const [isMobileViewport, setIsMobileViewport] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const heroVideoEnabled = !isMobileViewport && !prefersReducedMotion;

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    document.documentElement.classList.add('home-scroll-enabled');
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    return () => {
      document.documentElement.classList.remove('home-scroll-enabled');
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    function updateOnScroll() {
      setScrolled(window.scrollY > 40);
      if (progressRef.current) {
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = documentHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / documentHeight)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    }

    window.addEventListener('scroll', updateOnScroll, { passive: true });
    updateOnScroll();
    return () => window.removeEventListener('scroll', updateOnScroll);
  }, []);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreferences = () => {
      setIsMobileViewport(mobileQuery.matches);
      setPrefersReducedMotion(motionQuery.matches);
    };

    mobileQuery.addEventListener('change', updatePreferences);
    motionQuery.addEventListener('change', updatePreferences);
    updatePreferences();

    return () => {
      mobileQuery.removeEventListener('change', updatePreferences);
      motionQuery.removeEventListener('change', updatePreferences);
    };
  }, []);

  useEffect(() => {
    if (!isMobileViewport || prefersReducedMotion) return undefined;

    const intervalId = window.setInterval(() => {
      setHeroImageIndex((currentIndex) => (currentIndex + 1) % heroSlides.length);
    }, 8000);

    return () => window.clearInterval(intervalId);
  }, [isMobileViewport, prefersReducedMotion]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const root = document.documentElement;
    const duration = 1050;
    let animationFrame = 0;
    let isAnimating = false;
    let cooldownUntil = 0;

    function animateTo(section) {
      const startY = window.scrollY;
      const targetY = section.offsetTop;
      const startTime = performance.now();
      if (Math.abs(targetY - startY) < 2) return;

      isAnimating = true;
      root.classList.add('home-scroll-animating');

      function step(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const easedProgress = progress < 0.5
          ? 4 * progress ** 3
          : 1 - ((-2 * progress + 2) ** 3) / 2;
        window.scrollTo(0, startY + (targetY - startY) * easedProgress);

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(step);
          return;
        }

        window.scrollTo(0, targetY);
        root.classList.remove('home-scroll-animating');
        isAnimating = false;
        cooldownUntil = performance.now() + 160;
      }

      animationFrame = window.requestAnimationFrame(step);
    }

    function handleWheel(event) {
      if (window.matchMedia('(max-width: 767px)').matches) return;

      if (
        event.ctrlKey
        || event.shiftKey
        || Math.abs(event.deltaY) < 3
        || Math.abs(event.deltaX) > Math.abs(event.deltaY)
        || (event.target instanceof Element && event.target.closest('select, [contenteditable="true"]'))
      ) {
        return;
      }

      const sections = Array.from(document.querySelectorAll('.home-scroll-section'));
      const scrollY = window.scrollY;
      const currentIndex = sections.findIndex((section) => (
        scrollY >= section.offsetTop - 1
        && scrollY < section.offsetTop + section.offsetHeight - 1
      ));
      if (currentIndex < 0) return;

      const current = sections[currentIndex];
      const direction = Math.sign(event.deltaY);
      const sectionBottom = current.offsetTop + current.offsetHeight;
      if (isAnimating) {
        event.preventDefault();
        return;
      }

      const isTallerThanViewport = current.offsetHeight > window.innerHeight + 32;
      if (
        isTallerThanViewport
        && ((direction > 0 && scrollY + window.innerHeight < sectionBottom - 2)
          || (direction < 0 && scrollY > current.offsetTop + 2))
      ) {
        return;
      }

      if (performance.now() < cooldownUntil) {
        event.preventDefault();
        return;
      }

      const next = sections[currentIndex + direction];
      if (!next) return;

      event.preventDefault();
      animateTo(next);
    }

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.cancelAnimationFrame(animationFrame);
      root.classList.remove('home-scroll-animating');
    };
  }, []);

  useLayoutEffect(() => {
    const logo = logoRef.current;
    if (!logo || !logo.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const completionTimeout = window.setTimeout(() => {
        window.dispatchEvent(new Event('harmonia:intro-complete'));
      }, 0);
      return () => window.clearTimeout(completionTimeout);
    }

    let cancelled = false;
    let animationFrame = 0;
    let logoAnimation;
    let introLogo;
    let logoWasHidden = false;
    const originalVisibility = logo.style.visibility;
    const panels = [];
    const panelAnimations = [];
    const logoImage = logo.querySelector('img');
    const imageReady = logoImage?.decode?.() ?? Promise.resolve();

    function removeIntro() {
      if (logoWasHidden) {
        logo.style.visibility = originalVisibility;
        logoWasHidden = false;
      }
      introLogo?.remove();
      introLogo = undefined;
      panels.forEach(({ element }) => element.remove());
      panels.length = 0;
    }

    function startIntro() {
      if (cancelled || !logo.isConnected) return;

      const rect = logo.getBoundingClientRect();
      const scale = Math.min(3.2, (window.innerWidth * 0.82) / rect.width);
      const startScale = scale * 0.35;
      const startOffsetX = window.innerWidth / 2 - rect.left - (rect.width * startScale) / 2;
      const startOffsetY = window.innerHeight / 2 - rect.top - (rect.height * startScale) / 2;
      const peakOffsetX = window.innerWidth / 2 - rect.left - (rect.width * scale) / 2;
      const peakOffsetY = window.innerHeight / 2 - rect.top - (rect.height * scale) / 2;
      const startTransform = `translate(${startOffsetX}px, ${startOffsetY}px) scale(${startScale})`;
      const peakTransform = `translate(${peakOffsetX}px, ${peakOffsetY}px) scale(${scale})`;
      const duration = 2000;
      const returnStart = 0.54;
      introLogo = logo.cloneNode(true);
      introLogo.querySelector('img')?.classList.remove('site-header-logo--light');

      ['left', 'right'].forEach((side) => {
        const panel = document.createElement('div');
        panel.setAttribute('aria-hidden', 'true');
        Object.assign(panel.style, {
          position: 'fixed',
          top: '0',
          bottom: '0',
          width: '50vw',
          backgroundColor: '#FAF7F2',
          zIndex: '70',
          pointerEvents: 'none'
        });
        panel.style[side] = '0';
        document.body.appendChild(panel);
        panels.push({ element: panel, side });
      });

      introLogo.removeAttribute('href');
      introLogo.setAttribute('aria-hidden', 'true');
      introLogo.setAttribute('tabindex', '-1');
      Object.assign(introLogo.style, {
        position: 'fixed',
        left: `${rect.left}px`,
        top: `${rect.top}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        display: 'inline-block',
        zIndex: '71',
        pointerEvents: 'none',
        transformOrigin: 'top left'
      });
      document.body.appendChild(introLogo);
      logo.style.visibility = 'hidden';
      logoWasHidden = true;

      logoAnimation = introLogo.animate(
        [
          { transform: startTransform, opacity: 0, filter: 'brightness(1.25) drop-shadow(0 0 16px rgba(197, 168, 128, 0.7))', offset: 0 },
          { transform: startTransform, opacity: 1, filter: 'brightness(1.25) drop-shadow(0 0 16px rgba(197, 168, 128, 0.7))', offset: 0.1, easing: 'cubic-bezier(0.42, 0, 0.58, 1)' },
          { transform: peakTransform, opacity: 1, filter: 'brightness(1.15) drop-shadow(0 0 12px rgba(197, 168, 128, 0.55))', offset: 0.45, easing: 'linear' },
          { transform: peakTransform, opacity: 1, filter: 'brightness(1.08) drop-shadow(0 0 7px rgba(197, 168, 128, 0.3))', offset: returnStart, easing: 'cubic-bezier(0.42, 0, 0.58, 1)' },
          { transform: 'translate(0, 0) scale(1)', opacity: 1, filter: 'brightness(1) drop-shadow(0 0 0 rgba(197, 168, 128, 0))', easing: 'cubic-bezier(0.42, 0, 0.58, 1)' }
        ],
        { duration, easing: 'linear', fill: 'forwards' }
      );

      panels.forEach(({ element, side }) => {
        const direction = side === 'left' ? '-105%' : '105%';
        const animation = element.animate(
          [
            { transform: 'translateX(0)', opacity: 1, offset: 0, easing: 'cubic-bezier(0.42, 0, 0.58, 1)' },
            { transform: `translateX(${direction})`, opacity: 1, offset: 0.7, easing: 'linear' },
            { transform: `translateX(${direction})`, opacity: 0 }
          ],
          {
            duration: duration * (1 - returnStart),
            delay: duration * returnStart,
            easing: 'linear',
            fill: 'forwards'
          }
        );
        panelAnimations.push(animation);
      });

      logoAnimation.onfinish = () => {
        removeIntro();
        window.dispatchEvent(new Event('harmonia:intro-complete'));
      };
    }

    animationFrame = window.requestAnimationFrame(() => {
      const fontsReady = document.fonts?.ready ?? Promise.resolve();
      Promise.all([fontsReady, imageReady]).then(() => {
        if (cancelled) return;
        animationFrame = window.requestAnimationFrame(startIntro);
      });
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(animationFrame);
      logoAnimation?.cancel();
      panelAnimations.forEach((animation) => animation.cancel());
      removeIntro();
    };
  }, []);

  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;

    const revealTargets = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-waiting');
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    revealTargets.forEach((target) => {
      target.classList.add('luxury-reveal');
      if (target.getBoundingClientRect().top > window.innerHeight * 0.9) {
        target.classList.add('is-waiting');
      }
      observer.observe(target);
    });

    return () => {
      observer.disconnect();
      revealTargets.forEach((target) => target.classList.remove('luxury-reveal', 'is-waiting', 'is-visible'));
    };
  }, []);

  function handleBookingSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
    setCharterRequest(null);
  }

  function handleHeroBookingSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    setSubmitted(false);
    setCharterRequest({
      cabinCount: formData.get('cabinCount'),
      preferredDate: formData.get('departureDate'),
      preferredTime: formData.get('preferredTime')
    });
    document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleExploreClick(event) {
    const section = document.querySelector('#ownership');
    if (!section) return;

    event.preventDefault();
    window.cancelAnimationFrame(scrollAnimationRef.current);

    const startY = window.scrollY;
    const targetY = section.getBoundingClientRect().top + window.scrollY;
    const duration = 900;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, targetY);
      window.history.replaceState(null, '', '#ownership');
      return;
    }

    const startTime = performance.now();

    function animateScroll(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const easedProgress = 1 - ((1 - progress) ** 3);
      window.scrollTo(0, startY + ((targetY - startY) * easedProgress));

      if (progress < 1) {
        scrollAnimationRef.current = window.requestAnimationFrame(animateScroll);
        return;
      }

      window.scrollTo(0, targetY);
      window.history.replaceState(null, '', '#ownership');
    }

    scrollAnimationRef.current = window.requestAnimationFrame(animateScroll);
  }

  return (
    <>
      <div
        ref={progressRef}
        className="fixed top-0 left-0 right-0 border-t border-champagne z-[60] origin-left scale-x-0 pointer-events-none"
        aria-hidden="true"
      />
      <div className="home-page min-h-screen flex flex-col bg-cream-ground text-on-cream-ground font-body antialiased selection:bg-champagne selection:text-on-champagne">
        <SiteHeader isHome logoRef={logoRef} scrolled={scrolled} />

        <main className="flex-1 max-md:pt-[72px]">
          <section id="hero" className="home-scroll-section home-hero-section relative flex items-end justify-center overflow-hidden bg-scrim-dark max-md:flex-col max-md:items-stretch">
            <div className="absolute inset-0 max-md:relative max-md:inset-auto max-md:w-full max-md:aspect-square max-md:shrink-0">
              <video
                src={heroVideoEnabled ? heroVideo : undefined}
                poster={cruiseSide}
                autoPlay={heroVideoEnabled}
                loop
                muted
                playsInline
                preload={heroVideoEnabled ? 'metadata' : 'none'}
                aria-hidden="true"
                tabIndex={-1}
                onError={(event) => console.error('Unable to load the hero video.', event.currentTarget.error)}
                className="absolute inset-0 hidden h-full w-full object-cover object-[center_48%] md:block"
              />
              {heroSlides.map((slide, index) => (
                <picture
                  key={slide.image}
                  className={`absolute inset-0 block h-full w-full object-cover object-[center_48%] md:object-center md:hidden transition-opacity duration-[2600ms] ease-in-out ${
                    index === heroImageIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                >
                  <source media="(max-width: 767px)" srcSet={slide.mobileImage} />
                  <img
                    src={slide.image}
                    alt={index === heroImageIndex ? slide.alt : ''}
                    aria-hidden={index !== heroImageIndex}
                    className="w-full h-full object-cover object-[center_48%] md:object-center"
                  />
                </picture>
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-scrim-dark/80 via-scrim-dark/25 to-scrim-dark/55 max-md:hidden" aria-hidden="true" />
            <div className="relative z-10 w-full max-w-6xl mx-auto px-lg lg:px-3xl pb-3xl pt-section-lg max-md:relative max-md:inset-auto max-md:bottom-auto max-md:bg-cream-ground max-md:px-md max-md:py-lg text-center flex flex-col items-center gap-lg max-md:gap-sm">
              <h1
                data-component-id="typography-display"
                data-component-type="typography"
                data-component-variant="display"
                data-design-text-token="display-lg"
                className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-scrim-dark max-md:text-[26px] max-md:leading-[32px] max-md:tracking-[1.2px] max-md:text-on-cream-ground text-balance"
              >
                Một chuyến đi, theo cách của bạn
              </h1>
              <p
                data-component-id="typography-body"
                data-component-type="typography"
                data-component-variant="body"
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-on-scrim-dark/90 max-md:text-[13px] max-md:leading-[20px] max-md:text-sand-text max-w-xl text-pretty"
              >
                Chọn cabin, ngày đi và khung giờ mong muốn trên du thuyền Harmonia.
              </p>
              <form
                onSubmit={handleHeroBookingSubmit}
                className="grid w-full max-w-4xl grid-cols-2 gap-1 rounded-lg border border-white/40 bg-[#D6C9B6]/85 p-1 text-left shadow-[0_16px_48px_rgba(20,16,14,0.2)] backdrop-blur-md max-md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.2fr)_36px] max-md:gap-0 max-md:rounded-xl max-md:border-[#C5A880] max-md:bg-[#EFE9DF] max-md:p-0 max-md:shadow-[0_8px_24px_rgba(20,16,14,0.12)] max-md:backdrop-blur-sm md:grid-cols-[0.8fr_1.1fr_1.1fr_auto]"
              >
                <label className="flex min-h-[52px] min-w-0 flex-col justify-center gap-xs rounded-md bg-cream-ground px-md py-1 text-on-cream-ground max-md:min-h-[44px] max-md:rounded-none max-md:border-r max-md:border-outline-hairline max-md:bg-transparent max-md:px-1 max-md:py-0 md:min-h-[52px]">
                  <span className="hidden font-body text-[11px] leading-4 font-light uppercase tracking-[2px] text-bronze md:block">Số cabin</span>
                  <span className="font-body text-[9px] leading-3 font-light uppercase tracking-[1px] text-bronze max-md:text-black md:hidden">Cabin</span>
                  <select
                    name="cabinCount"
                    defaultValue="1"
                    className="w-full min-w-0 border-0 bg-transparent p-0 pr-3 font-body text-body-md text-on-cream-ground focus:ring-0 max-md:text-[11px] max-md:text-black md:pr-lg"
                  >
                    {[1, 2, 3, 4, 5].map((count) => (
                      <option key={count} value={count}>{count} cabin</option>
                    ))}
                  </select>
                </label>
                <label className="flex min-h-[52px] min-w-0 flex-col justify-center gap-xs rounded-md bg-cream-ground px-md py-1 text-on-cream-ground max-md:min-h-[44px] max-md:rounded-none max-md:border-r max-md:border-outline-hairline max-md:bg-transparent max-md:px-1 max-md:py-0 md:min-h-[52px]">
                  <span className="hidden font-body text-[11px] leading-4 font-light uppercase tracking-[2px] text-bronze md:block">Ngày khởi hành</span>
                  <span className="font-body text-[9px] leading-3 font-light uppercase tracking-[1px] text-bronze max-md:text-black md:hidden">Ngày</span>
                  <input
                    type="date"
                    name="departureDate"
                    min={getTodayDateInputValue()}
                    required
                    className="w-full min-w-0 border-0 bg-transparent p-0 font-body text-body-md text-on-cream-ground focus:ring-0 max-md:text-[10px] max-md:text-black"
                  />
                </label>
                <label className="flex min-h-[52px] min-w-0 flex-col justify-center gap-xs rounded-md bg-cream-ground px-md py-1 text-on-cream-ground max-md:min-h-[44px] max-md:rounded-none max-md:border-r max-md:border-outline-hairline max-md:bg-transparent max-md:px-1 max-md:py-0 md:min-h-[52px]">
                  <span className="hidden font-body text-[11px] leading-4 font-light uppercase tracking-[2px] text-bronze md:block">Khung giờ mong muốn</span>
                  <span className="font-body text-[9px] leading-3 font-light uppercase tracking-[1px] text-bronze max-md:text-black md:hidden">Khung giờ</span>
                  <input
                    type="text"
                    name="preferredTime"
                    required
                    placeholder="Ví dụ: 09:00 – 13:00"
                    className="w-full min-w-0 border-0 bg-transparent p-0 font-body text-body-md text-on-cream-ground placeholder:text-black focus:ring-0 max-md:text-[10px] max-md:text-black"
                  />
                </label>
                <button
                  type="submit"
                  aria-label="Tìm cabin"
                  className="flex min-h-[52px] min-w-[36px] items-center justify-center rounded-md bg-cream-ground px-0 text-on-cream-ground transition-colors duration-state-change ease-state-change hover:bg-sand-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne max-md:min-h-[44px] max-md:rounded-r-[11px] max-md:rounded-l-none max-md:border-0 max-md:bg-white max-md:text-black md:min-w-[72px] md:px-md md:min-h-[52px]"
                >
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">search</span>
                </button>
              </form>
            </div>
          </section>

          <section className="relative z-20 flex h-[76px] items-center justify-center border-b border-outline-hairline bg-cream-ground text-on-cream-ground">
            <a
              href="#ownership"
              onClick={handleExploreClick}
              className="group inline-flex h-full flex-col items-center justify-center gap-0 font-body text-body-md text-sand-text transition-colors duration-state-change ease-state-change hover:text-teak focus-visible:outline focus-visible:outline-1 focus-visible:outline-bronze"
            >
              <span>Khám phá du thuyền</span>
              <span className="material-symbols-outlined text-sm text-bronze transition-transform duration-state-change ease-state-change group-hover:translate-y-1" aria-hidden="true">
                keyboard_arrow_down
              </span>
            </a>
          </section>

          <section id="ownership" className="home-scroll-section bg-white text-on-cream-ground">
            <div className="home-ownership-grid grid grid-cols-1 lg:grid-cols-2 items-stretch">
              <div data-reveal className="relative max-md:order-2 min-h-[480px] lg:min-h-[720px] max-md:min-h-0 max-md:aspect-[9/16] lg:ml-[1px] bg-white overflow-hidden">
                <HoverTransitionImage
                  image={cruiseAngle}
                  hoverImage={getAlternateImage(cruiseAngle)}
                  alt="Du thuyền Harmonia nhìn chéo từ phía trước"
                  mobileImage={heroMobileAngle}
                  mobileHoverImage={heroMobileSide}
                  className="absolute inset-0 max-md:aspect-[9/16] max-md:min-h-0"
                />
              </div>
              <div className="max-md:contents px-lg py-section lg:px-3xl lg:py-section-lg flex flex-col justify-center">
                <div className="max-md:contents w-full flex flex-col gap-xl">
                  <div className="max-md:contents flex flex-col gap-md">
                    <div data-reveal style={{ transitionDelay: '100ms' }} className="max-md:order-1 max-md:px-lg max-md:pt-section max-md:pb-lg flex flex-col gap-md">
                      <span
                        data-component-id="typography-label"
                        data-component-type="typography"
                        data-component-variant="label"
                        data-design-text-token="label-sm"
                        className="font-label text-label-sm uppercase text-bronze"
                      >
                        SỞ HỮU
                      </span>
                      <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-cream-ground text-balance">
                        Một con tàu, một phong cách sống
                      </h2>
                    </div>
                    <p data-reveal data-design-text-token="body-lg" className="max-md:order-3 max-md:px-lg max-md:pt-lg font-body text-body-lg text-sand-text text-pretty">
                      Mỗi chiếc Harmonia được hoàn thiện thủ công theo đơn đặt hàng riêng, mang đến không gian sống biệt lập trên mặt nước cùng dịch vụ quản lý và vận hành trọn gói tại vịnh Hạ Long.
                    </p>
                  </div>
                  <div data-reveal data-component-id="table-standard" data-component-type="table" data-component-variant="standard" className="max-md:order-4 max-md:px-lg max-md:pb-section w-full">
                    <table className="w-full border-collapse">
                      <tbody className="divide-y divide-outline-hairline border-y border-outline-hairline">
                        {specifications.map(([label, value]) => (
                          <tr key={label}>
                            <th scope="row" className="py-md text-left font-normal">
                              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-sand-text">{label}</span>
                            </th>
                            <td className="py-md text-right">
                              <span className={`font-body text-body-lg tabular-nums ${label === 'Tình trạng' ? 'text-teak' : 'text-on-cream-ground'}`}>
                                {value}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="collection" className="home-scroll-section bg-sand-surface text-on-sand-surface py-section lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-lg lg:px-3xl flex flex-col gap-3xl">
              <div data-reveal className="flex flex-col gap-sm max-w-3xl">
                <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-sand-text">BỘ SƯU TẬP</span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-sand-surface">
                  Những tuyệt tác trên vịnh
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-xl items-stretch">
                {yachts.map((yacht, index) => (
                  <article key={yacht.name} data-reveal data-component-id="card-action" data-component-type="card" data-component-variant="action" style={{ transitionDelay: `${index * 90}ms` }} className="flex flex-col bg-cream-ground h-full">
                    <HoverTransitionImage
                      image={yacht.image}
                      hoverImage={getAlternateImage(yacht.image)}
                      alt={`Du thuyền ${yacht.name}`}
                      className="relative w-full aspect-[4/3] bg-outline-hairline"
                    />
                    <div className="p-xl flex flex-col flex-1 justify-between gap-lg">
                      <div className="flex flex-col gap-sm">
                        <h3 data-design-text-token="title-md" className="font-title text-title-md uppercase text-on-cream-ground">{renderYachtName(yacht.name)}</h3>
                        <p data-design-text-token="body-md" className="font-body text-body-md text-sand-text text-balance">{yacht.description}</p>
                      </div>
                      <footer className="flex flex-col gap-md pt-md border-t border-outline-hairline">
                        <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">Giá theo yêu cầu</span>
                        <a href={`/yacht/${yacht.slug}`} className="inline-flex items-center gap-sm font-label text-sm font-medium tracking-[1.5px] uppercase text-teak hover:text-on-cream-ground hover:underline underline-offset-4 transition-colors duration-state-change ease-state-change">
                          <span data-design-text-token="body-md">Xem chi tiết</span>
                          <span className="material-symbols-outlined text-lg text-bronze" aria-hidden="true">arrow_forward</span>
                        </a>
                      </footer>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="interior" className="home-scroll-section group relative flex items-center bg-scrim-dark overflow-hidden">
            <HoverTransitionImage
              image={cruiseDeck}
              hoverImage={getAlternateImage(cruiseDeck)}
              alt="Toàn cảnh boong tàu Harmonia nhìn từ trên cao"
              mobileImage={heroMobileDeck}
              mobileHoverImage={heroMobileAngle}
              className="absolute inset-0"
            />
            <div className="absolute inset-0 bg-scrim-dark/70 md:bg-transparent md:bg-gradient-to-r md:from-scrim-dark/85 md:via-scrim-dark/55 md:to-transparent" aria-hidden="true" />
            <div className="relative z-10 max-w-7xl w-full mx-auto px-lg lg:px-3xl py-section">
              <div data-reveal className="max-w-lg flex flex-col gap-md">
                <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-on-scrim-dark">NỘI THẤT CHẾ TÁC</span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-scrim-dark text-balance">
                  Tĩnh tại trong từng đường cong gỗ teak
                </h2>
                <p data-design-text-token="body-lg" className="font-body text-body-lg text-on-scrim-dark/90 text-pretty">
                  Trần gỗ tự nhiên uốn lượn theo đường sóng, kết hợp ghế da thủ công và ánh sáng dịu nhẹ tại quầy bar riêng nhìn thẳng ra vịnh.
                </p>
              </div>
            </div>
          </section>

          <section id="charter" className="home-scroll-section home-charter-section bg-cream-ground text-on-cream-ground py-section lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-lg lg:px-3xl flex flex-col gap-3xl">
              <div data-reveal className="text-center max-w-3xl mx-auto flex flex-col gap-sm">
                <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">THUÊ TÀU RIÊNG</span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-cream-ground">
                  Hải trình được thiết kế riêng
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-outline-hairline border-y border-outline-hairline">
                {charterSteps.map((step, index) => (
                  <div key={step.number} data-reveal style={{ transitionDelay: `${index * 90}ms` }} className="py-xl md:px-xl md:py-2xl flex flex-col gap-md">
                    <span className="material-symbols-outlined text-2xl text-bronze" aria-hidden="true">{step.icon}</span>
                    <span data-design-text-token="numeral-lg" className="font-numeral text-numeral-lg-mobile md:text-numeral-lg text-bronze tabular-nums">
                      {step.number}
                    </span>
                    <h3 data-design-text-token="headline-md" className="font-title text-headline-md uppercase text-on-cream-ground">{step.title}</h3>
                    <p data-design-text-token="body-lg" className="font-body text-body-lg text-sand-text">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <div className="home-scroll-section home-contact-panel flex flex-col">
          <BookingSection
            submitted={submitted}
            onSubmit={handleBookingSubmit}
            bookingRequest={charterRequest}
          />
          <SiteFooter />
        </div>
      </div>
    </>
  );
}

export default HomePage;
