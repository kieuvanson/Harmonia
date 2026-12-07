import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import cruiseAngle from '../../images/cruise-angle.webp';
import cruiseDeck from '../../images/cruise-deck.webp';
import cruiseProfile from '../../images/cruise-profile.webp';
import cruiseSide from '../../images/cruise-side.webp';
import heroVideo from '../../images/hero-video.mp4';
import heroMobileVideo from '../../images/hero-mobile.mp4';
import heroPoster from '../../images/hero-poster.webp';
import heroMobilePoster from '../../images/hero-poster-mobile.webp';
import heroMobileAngle from '../../images/hero-mobile-angle.webp';
import heroMobileDeck from '../../images/hero-mobile-deck.webp';
import heroMobileSide from '../../images/hero-mobile-side.webp';
import BookingSection from '../components/BookingSection.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import {
  charterExclusions,
  charterInclusions,
  charterSteps,
  itineraries,
  pricingPackages,
  yachts
} from '../data/homePageData.js';
import { useLanguage } from '../i18n/useLanguage.js';

const demoImages = [cruiseProfile, cruiseSide, cruiseAngle, cruiseDeck];

function normalizeSearchText(text) {
  return text
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/\s+/g, ' ')
    .trim();
}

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

function HomePage() {
  const { t } = useLanguage();
  const logoRef = useRef(null);
  const progressRef = useRef(null);
  const scrollAnimationRef = useRef(0);
  const [scrolled, setScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [itineraryQuery, setItineraryQuery] = useState('');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const heroVideoEnabled = !prefersReducedMotion;
  const [isMobileViewport, setIsMobileViewport] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  );
  const heroVideoSrc = isMobileViewport ? heroMobileVideo : heroVideo;
  const heroPosterSrc = isMobileViewport ? heroMobilePoster : heroPoster;
  const yacht = yachts[0];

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
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(motionQuery.matches);

    motionQuery.addEventListener('change', updatePreference);
    updatePreference();

    return () => {
      motionQuery.removeEventListener('change', updatePreference);
    };
  }, []);

  useEffect(() => {
    const viewportQuery = window.matchMedia('(max-width: 767px)');
    const updateViewport = () => setIsMobileViewport(viewportQuery.matches);

    viewportQuery.addEventListener('change', updateViewport);
    updateViewport();

    return () => {
      viewportQuery.removeEventListener('change', updateViewport);
    };
  }, []);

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
  }

  function handleItinerarySearchSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setItineraryQuery(String(formData.get('searchQuery') ?? '').trim());
    document.querySelector('#itineraries')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleExploreClick(event) {
    const section = document.querySelector('#yacht');
    if (!section) return;

    event.preventDefault();
    window.cancelAnimationFrame(scrollAnimationRef.current);

    const startY = window.scrollY;
    const targetY = section.getBoundingClientRect().top + window.scrollY;
    const duration = 900;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, targetY);
      window.history.replaceState(null, '', '#yacht');
      return;
    }

    const startTime = performance.now();

    function animateScroll(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const easedProgress = 1 - ((1 - progress) ** 3);
      window.scrollTo(0, startY + (targetY - startY) * easedProgress);

      if (progress < 1) {
        scrollAnimationRef.current = window.requestAnimationFrame(animateScroll);
        return;
      }

      window.scrollTo(0, targetY);
      window.history.replaceState(null, '', '#yacht');
    }

    scrollAnimationRef.current = window.requestAnimationFrame(animateScroll);
  }

  const normalizedQuery = normalizeSearchText(itineraryQuery);

  const filteredItineraries = normalizedQuery
    ? itineraries.filter((route) => {
      const searchableText = [
        route.name,
        route.description,
        route.duration,
        ...route.highlights
      ].join(' ');

      return normalizeSearchText(searchableText).includes(normalizedQuery);
    })
    : itineraries;

  return (
    <>
      <div
        ref={progressRef}
        className="fixed top-0 left-0 right-0 border-t border-champagne z-[60] origin-left scale-x-0 pointer-events-none"
        aria-hidden="true"
      />
      <div className="home-page min-h-screen flex flex-col bg-cream-ground text-on-cream-ground font-body antialiased selection:bg-champagne selection:text-on-champagne">
        <SiteHeader isHome logoRef={logoRef} scrolled={scrolled} onSearchSubmit={handleItinerarySearchSubmit} />

        <main className="flex-1 max-md:pt-[72px]">
          <section id="hero" className="home-scroll-section home-hero-section relative flex items-end justify-center overflow-hidden bg-scrim-dark max-md:flex-col max-md:items-stretch">
            <div className="absolute inset-0 max-md:relative max-md:inset-auto max-md:w-full max-md:aspect-square max-md:shrink-0">
              <video
                src={heroVideoEnabled ? heroVideoSrc : undefined}
                poster={heroPosterSrc}
                autoPlay={heroVideoEnabled}
                loop
                muted
                playsInline
                preload={heroVideoEnabled ? 'metadata' : 'none'}
                aria-hidden="true"
                tabIndex={-1}
                onError={(event) => console.error('Unable to load the hero video.', event.currentTarget.error)}
                className={`absolute inset-0 h-full w-full object-cover ${
                  heroVideoEnabled ? 'block' : 'max-md:hidden'
                }`}
              />
              {!heroVideoEnabled && (
                <picture
                  className="absolute inset-0 block h-full w-full md:hidden"
                >
                  <source media="(max-width: 767px)" srcSet={heroMobileSide} />
                  <img
                    src={cruiseSide}
                    alt={t('Du thuyền Harmonia màu trắng đang chạy giữa vịnh đá vôi Hạ Long ban ngày')}
                    className="h-full w-full object-cover object-[center_48%] md:object-center"
                  />
                </picture>
              )}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-scrim-dark/70 via-scrim-dark/10 to-scrim-dark/45 max-md:hidden" aria-hidden="true" />
            <div className="relative z-10 w-full max-w-6xl mx-auto px-lg lg:px-3xl pb-3xl pt-section-lg max-md:relative max-md:inset-auto max-md:bottom-auto max-md:bg-cream-ground max-md:px-md max-md:py-lg text-center flex flex-col items-center gap-lg max-md:gap-sm">
              <h1
                data-component-id="typography-display"
                data-component-type="typography"
                data-component-variant="display"
                data-design-text-token="display-lg"
                className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-scrim-dark max-md:text-[26px] max-md:leading-[32px] max-md:tracking-[1.2px] max-md:text-on-cream-ground text-balance drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]"
              >
                {t('Một chuyến đi, theo cách của bạn')}
              </h1>
              <p
                data-component-id="typography-body"
                data-component-type="typography"
                data-component-variant="body"
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-on-scrim-dark/90 max-md:text-[13px] max-md:leading-[20px] max-md:text-sand-text max-w-xl text-pretty drop-shadow-[0_1px_8px_rgba(0,0,0,0.6)]"
              >
                {t('Một con tàu duy nhất tại vịnh Hạ Long. Thuê theo giờ, theo ngày hoặc theo tuần — bạn chọn nhịp, chúng tôi lo phần còn lại.')}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-md sm:gap-lg mt-sm">
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center border border-teak bg-teak px-3xl py-md font-label text-label-lg uppercase text-on-teak transition-colors duration-state-change ease-state-change hover:border-bronze hover:bg-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze"
                >
                  {t('Đặt chuyến ngay')}
                </a>
                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center border border-on-scrim-dark/50 px-3xl py-md font-label text-label-lg uppercase text-on-scrim-dark transition-colors duration-state-change ease-state-change hover:border-champagne hover:text-champagne focus-visible:outline focus-visible:outline-2 focus-visible:outline-champagne"
                >
                  {t('Xem bảng giá')}
                </a>
              </div>
            </div>
          </section>

          <section className="relative z-20 flex h-[76px] items-center justify-center border-b border-outline-hairline bg-cream-ground text-on-cream-ground">
            <a
              href="#yacht"
              onClick={handleExploreClick}
              className="group inline-flex h-full flex-col items-center justify-center gap-0 font-body text-body-md text-sand-text transition-colors duration-state-change ease-state-change hover:text-teak focus-visible:outline focus-visible:outline-1 focus-visible:outline-bronze"
            >
              <span>{t('Khám phá con tàu')}</span>
              <span className="material-symbols-outlined text-sm text-bronze transition-transform duration-state-change ease-state-change group-hover:translate-y-1" aria-hidden="true">
                keyboard_arrow_down
              </span>
            </a>
          </section>

          <section id="yacht" className="home-scroll-section home-ownership-grid bg-white text-on-cream-ground">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
              <div data-reveal className="relative min-h-[480px] lg:min-h-[720px] max-md:min-h-0 max-md:aspect-[9/16] lg:ml-[1px] bg-white overflow-hidden">
                <HoverTransitionImage
                  image={cruiseAngle}
                  hoverImage={getAlternateImage(cruiseAngle)}
                  alt={t('Du thuyền Harmonia nhìn chéo từ phía trước')}
                  mobileImage={heroMobileAngle}
                  mobileHoverImage={heroMobileSide}
                  className="absolute inset-0 max-md:aspect-[9/16] max-md:min-h-0"
                />
              </div>
              <div className="px-lg py-section lg:px-3xl lg:py-section-lg flex flex-col justify-center">
                <div className="w-full flex flex-col gap-xl">
                  <div className="flex flex-col gap-md">
                    <div data-reveal style={{ transitionDelay: '100ms' }} className="flex flex-col gap-md">
                      <span
                        data-component-id="typography-label"
                        data-component-type="typography"
                        data-component-variant="label"
                        data-design-text-token="label-sm"
                        className="font-label text-label-sm uppercase text-bronze"
                      >
                        {t('CON TÀU CỦA CHÚNG TÔI')}
                      </span>
                      <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-cream-ground text-balance">
                        {t('Một con tàu, một phong cách sống')}
                      </h2>
                    </div>
                    <p data-reveal data-design-text-token="body-lg" className="font-body text-body-lg text-sand-text text-pretty">
                      {t('Harmonia là con tàu duy nhất của Công ty TNHH Hương Anh Cruises, vận hành tại vịnh Hạ Long từ năm 2025. 38,5 m dài, 5 cabin riêng tư và 12 chỗ cho tối đa 12 khách — không phải một bộ sưu tập, mà là một con tàu được chăm chút kỹ để dành riêng cho bạn.')}
                    </p>
                  </div>
                  <div data-reveal data-component-id="table-standard" data-component-type="table" data-component-variant="standard" className="w-full">
                    <table className="w-full border-collapse">
                      <tbody className="divide-y divide-outline-hairline border-y border-outline-hairline">
                        {yacht.specifications.map(([label, value]) => (
                          <tr key={label}>
                            <th scope="row" className="py-md text-left font-normal">
                              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-sand-text">{t(label)}</span>
                            </th>
                            <td className="py-md text-right">
                              <span className="font-body text-body-lg tabular-nums text-on-cream-ground">
                                {t(value)}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <a
                    href={`/yacht/${yacht.slug}`}
                    className="inline-flex w-fit items-center gap-sm border border-teak px-2xl py-md font-label text-label-lg uppercase text-teak hover:bg-teak hover:text-on-teak transition-colors duration-state-change ease-state-change"
                  >
                    {t('Xem hồ sơ con tàu')}
                    <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section id="pricing" className="home-scroll-section bg-cream-ground text-on-cream-ground py-section lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-lg lg:px-3xl flex flex-col gap-3xl">
              <div data-reveal className="flex flex-col gap-sm max-w-3xl">
                <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('BẢNG GIÁ')}</span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase">
                  {t('Chọn cách thuê phù hợp nhất')}
                </h2>
                <p className="font-body text-body-lg text-sand-text text-pretty">
                  {t('Giá dưới đây đã gồm thuyền trưởng, phi hành đoàn và thực đơn trên tàu. Chỉ cần chọn hạng, phần còn lại chúng tôi sắp xếp cùng bạn.')}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-xl items-stretch">
                {pricingPackages.map((pack, index) => (
                  <article
                    key={pack.id}
                    data-reveal
                    style={{ transitionDelay: `${index * 90}ms` }}
                    className={`flex flex-col gap-lg p-xl md:p-2xl ${
                      pack.featured
                        ? 'bg-teak text-on-teak border border-teak'
                        : 'bg-sand-surface text-on-sand-surface border border-outline-hairline'
                    }`}
                  >
                    <div className="flex flex-col gap-sm">
                      <span className={`font-label text-label-sm uppercase ${pack.featured ? 'text-champagne' : 'text-bronze'}`}>
                        {t(pack.name)}
                      </span>
                      <p className={`font-headline text-title-md uppercase ${pack.featured ? 'text-on-teak' : 'text-on-sand-surface'}`}>
                        {t(pack.price)}
                      </p>
                      <p className={`font-label text-label-sm uppercase ${pack.featured ? 'text-on-teak/70' : 'text-sand-text'}`}>
                        {t(pack.priceNote)}
                      </p>
                    </div>
                    <p className={`font-body text-body-md text-pretty ${pack.featured ? 'text-on-teak/85' : 'text-sand-text'}`}>
                      {t(pack.description)}
                    </p>
                    <a
                      href="#booking"
                      className={`mt-auto inline-flex items-center justify-center gap-sm px-2xl py-sm font-label text-label-lg uppercase transition-colors duration-state-change ease-state-change ${
                        pack.featured
                          ? 'border border-on-teak bg-on-teak text-teak hover:bg-transparent hover:text-on-teak'
                          : 'border border-teak text-teak hover:bg-teak hover:text-on-teak'
                      }`}
                    >
                      {t('Đặt chuyến này')}
                    </a>
                  </article>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2xl">
                <div data-reveal className="flex flex-col gap-md border border-outline-hairline bg-white p-xl">
                  <span className="font-label text-label-sm uppercase text-bronze">{t('Bao gồm')}</span>
                  <ul className="flex flex-col gap-sm">
                    {charterInclusions.map((item) => (
                      <li key={item} className="flex items-start gap-sm font-body text-body-md text-on-cream-ground">
                        <span className="material-symbols-outlined text-base text-bronze leading-none mt-[3px]" aria-hidden="true">check</span>
                        {t(item)}
                      </li>
                    ))}
                  </ul>
                </div>
                <div data-reveal style={{ transitionDelay: '90ms' }} className="flex flex-col gap-md border border-outline-hairline bg-white p-xl">
                  <span className="font-label text-label-sm uppercase text-sand-text">{t('Không bao gồm')}</span>
                  <ul className="flex flex-col gap-sm">
                    {charterExclusions.map((item) => (
                      <li key={item} className="flex items-start gap-sm font-body text-body-md text-sand-text">
                        <span className="material-symbols-outlined text-base text-sand-text leading-none mt-[3px]" aria-hidden="true">remove</span>
                        {t(item)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section id="itineraries" className="home-scroll-section bg-sand-surface text-on-sand-surface py-section lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-lg lg:px-3xl flex flex-col gap-3xl">
              <div data-reveal className="flex flex-col gap-sm max-w-3xl">
                <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-sand-text">{t('TUYẾN ĐƯỜNG')}</span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase">
                  {t('Những hành trình sẵn có')}
                </h2>
                <p className="font-body text-body-lg text-sand-text text-pretty">
                  {t('Bốn tuyến được thuyền trưởng của chúng tôi chạy thường xuyên. Bạn có thể chọn nguyên tuyến, hoặc nói với chúng tôi bạn muốn đi đâu — mọi thứ đều có thể sắp xếp lại.')}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-xl items-stretch">
                {filteredItineraries.map((route, index) => (
                  <article
                    key={route.id}
                    data-reveal
                    style={{ transitionDelay: `${index * 90}ms` }}
                    className="flex flex-col gap-lg bg-cream-ground p-xl md:p-2xl"
                  >
                    <div className="flex items-start justify-between gap-lg">
                      <h3 className="font-title text-title-md uppercase text-on-cream-ground">{t(route.name)}</h3>
                      <span className="shrink-0 font-label text-label-sm uppercase text-bronze tabular-nums">{t(route.duration)}</span>
                    </div>
                    <p className="font-body text-body-md text-sand-text text-pretty">{t(route.description)}</p>
                    <ul className="flex flex-wrap gap-sm">
                      {route.highlights.map((highlight) => (
                        <li key={highlight} className="border border-outline-hairline px-sm py-xs font-label text-label-sm uppercase text-sand-text">
                          {t(highlight)}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex items-center justify-between gap-lg border-t border-outline-hairline pt-md">
                      <span className="font-headline text-title-md text-on-cream-ground tabular-nums">{t(route.price)}</span>
                      <a
                        href="#booking"
                        className="inline-flex items-center gap-sm font-label text-sm font-medium tracking-[1.5px] uppercase text-teak hover:text-on-cream-ground hover:underline underline-offset-4 transition-colors duration-state-change ease-state-change"
                      >
                        {t('Đặt tuyến này')}
                        <span className="material-symbols-outlined text-lg text-bronze" aria-hidden="true">arrow_forward</span>
                      </a>
                    </div>
                  </article>
                ))}
                {filteredItineraries.length === 0 && (
                  <p className="font-body text-body-md text-sand-text" role="status">
                    {t('Không tìm thấy tuyến phù hợp')}
                  </p>
                )}
              </div>
            </div>
          </section>

          <section id="interior" className="home-scroll-section group relative flex items-center bg-scrim-dark overflow-hidden">
            <HoverTransitionImage
              image={cruiseDeck}
              hoverImage={getAlternateImage(cruiseDeck)}
              alt={t('Toàn cảnh boong tàu Harmonia nhìn từ trên cao')}
              mobileImage={heroMobileDeck}
              mobileHoverImage={heroMobileAngle}
              className="absolute inset-0"
            />
            <div className="absolute inset-0 bg-scrim-dark/70 md:bg-transparent md:bg-gradient-to-r md:from-scrim-dark/85 md:via-scrim-dark/55 md:to-transparent" aria-hidden="true" />
            <div className="relative z-10 max-w-7xl w-full mx-auto px-lg lg:px-3xl py-section">
              <div data-reveal className="max-w-lg flex flex-col gap-md">
                <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-on-scrim-dark">{t('NỘI THẤT CHẾ TÁC')}</span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-scrim-dark text-balance">
                  {t('Tĩnh tại trong từng đường cong gỗ teak')}
                </h2>
                <p data-design-text-token="body-lg" className="font-body text-body-lg text-on-scrim-dark/90 text-pretty">
                  {t('Trần gỗ tự nhiên uốn lượn theo đường sóng, kết hợp ghế da thủ công và ánh sáng dịu nhẹ tại quầy bar riêng nhìn thẳng ra vịnh.')}
                </p>
                <a
                  href={`/yacht/${yacht.slug}`}
                  className="mt-sm inline-flex w-fit items-center gap-sm border border-on-scrim-dark/50 px-2xl py-sm font-label text-label-lg uppercase text-on-scrim-dark transition-colors duration-state-change ease-state-change hover:border-champagne hover:text-champagne"
                >
                  {t('Xem hồ sơ con tàu')}
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
                </a>
              </div>
            </div>
          </section>

          <section id="charter" className="home-scroll-section home-charter-section bg-cream-ground text-on-cream-ground py-section lg:py-section-lg">
            <div className="max-w-7xl mx-auto px-lg lg:px-3xl flex flex-col gap-3xl">
              <div data-reveal className="text-center max-w-3xl mx-auto flex flex-col gap-sm">
                <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('CÁCH THUÊ')}</span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-cream-ground">
                  {t('Chỉ bốn bước là đi')}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-outline-hairline border-y border-outline-hairline">
                {charterSteps.map((step, index) => (
                  <div key={step.number} data-reveal style={{ transitionDelay: `${index * 90}ms` }} className="py-xl md:px-xl md:py-2xl flex flex-col gap-md">
                    <span className="material-symbols-outlined text-2xl text-bronze" aria-hidden="true">{step.icon}</span>
                    <span data-design-text-token="numeral-lg" className="font-numeral text-numeral-lg-mobile md:text-numeral-lg text-bronze tabular-nums">
                      {step.number}
                    </span>
                    <h3 data-design-text-token="headline-md" className="font-title text-headline-md uppercase text-on-cream-ground">{t(step.title)}</h3>
                    <p data-design-text-token="body-lg" className="font-body text-body-lg text-sand-text">{t(step.description)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <div className="home-scroll-section home-contact-panel flex flex-col">
          <BookingSection submitted={submitted} onSubmit={handleBookingSubmit} />
          <SiteFooter />
        </div>
      </div>
    </>
  );
}

export default HomePage;
