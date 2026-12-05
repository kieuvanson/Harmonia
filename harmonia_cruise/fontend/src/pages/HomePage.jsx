import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import cruiseAngle from '../../images/cruise-angle.jpg';
import cruiseDeck from '../../images/cruise-deck.jpg';
import cruiseProfile from '../../images/cruise-profile.jpg';
import cruiseSide from '../../images/cruise-side.jpg';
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

function HomePage() {
  const logoRef = useRef(null);
  const progressRef = useRef(null);
  const scrollAnimationRef = useRef(0);
  const [scrolled, setScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [heroImageIndex, setHeroImageIndex] = useState(0);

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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const intervalId = window.setInterval(() => {
      setHeroImageIndex((currentIndex) => (currentIndex + 1) % heroSlides.length);
    }, 8000);

    return () => window.clearInterval(intervalId);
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

  function handleExploreClick(event) {
    const section = document.querySelector('#collection');
    if (!section) return;

    event.preventDefault();
    window.cancelAnimationFrame(scrollAnimationRef.current);

    const startY = window.scrollY;
    const targetY = section.getBoundingClientRect().top + window.scrollY;
    const duration = 900;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, targetY);
      window.history.replaceState(null, '', '#collection');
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
      window.history.replaceState(null, '', '#collection');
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

        <main className="flex-1">
          <section id="hero" className="home-scroll-section home-hero-section relative flex items-end justify-center overflow-hidden bg-scrim-dark max-md:flex-col max-md:items-stretch">
            {heroSlides.map((slide, index) => (
              <React.Fragment key={slide.image}>
                <picture
                  className={`absolute inset-0 w-full h-full object-cover object-[center_48%] md:object-center transition-opacity duration-[2600ms] ease-in-out ${
                    index === heroImageIndex
                      ? 'opacity-100 max-md:relative max-md:inset-auto max-md:h-auto'
                      : 'opacity-0 pointer-events-none max-md:absolute max-md:inset-0 max-md:h-full'
                  }`}
                >
                  <source media="(max-width: 767px)" srcSet={slide.mobileImage} />
                  <img
                    src={slide.image}
                    alt={index === heroImageIndex ? slide.alt : ''}
                    aria-hidden={index !== heroImageIndex}
                    className="w-full h-full object-cover object-[center_48%] md:object-center max-md:h-auto"
                  />
                </picture>
              </React.Fragment>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-scrim-dark/80 via-scrim-dark/25 to-scrim-dark/55 max-md:bg-gradient-to-t max-md:from-scrim-dark/80 max-md:via-scrim-dark/20 max-md:to-transparent" aria-hidden="true" />
            <div className="relative z-10 max-w-4xl mx-auto px-lg lg:px-3xl pb-3xl pt-section-lg max-md:absolute max-md:inset-x-0 max-md:bottom-0 max-md:py-lg max-md:px-lg text-center flex flex-col items-center gap-lg">
              <span className="hidden max-md:block font-label text-label-sm uppercase text-champagne">HARMONIA CRUISE</span>
              <h1
                data-component-id="typography-display"
                data-component-type="typography"
                data-component-variant="display"
                data-design-text-token="display-lg"
                className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-scrim-dark max-md:text-[26px] max-md:leading-[32px] max-md:tracking-[1.2px] text-balance"
              >
                Hành trình của sự lãng mạn
              </h1>
              <p
                data-component-id="typography-body"
                data-component-type="typography"
                data-component-variant="body"
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-on-scrim-dark/90 max-md:text-[13px] max-md:leading-[20px] max-w-xl text-pretty"
              >
                Nghệ thuật du ngoạn riêng tư giữa kỳ quan vịnh di sản, nơi tĩnh lặng gặp gỡ tinh hoa chế tác hàng hải.
              </p>
              <a
                href="#collection"
                onClick={handleExploreClick}
                data-component-id="button-secondary"
                data-component-type="button"
                data-component-variant="secondary"
                className="mt-sm inline-flex items-center justify-center border border-on-scrim-dark text-on-scrim-dark max-md:border-on-scrim-dark max-md:text-on-scrim-dark px-2xl py-md max-md:px-xl max-md:py-sm uppercase font-label text-label-lg max-md:text-[11px] max-md:tracking-[2px] transition-colors duration-state-change ease-state-change hover:bg-on-scrim-dark hover:text-scrim-dark max-md:hover:bg-on-scrim-dark max-md:hover:text-scrim-dark focus-visible:outline focus-visible:outline-1 focus-visible:outline-champagne"
              >
                <span data-design-text-token="label-lg">Khám phá hành trình</span>
              </a>
            </div>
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
              <div data-reveal style={{ transitionDelay: '100ms' }} className="max-md:order-1 px-lg py-section lg:px-3xl lg:py-section-lg flex flex-col justify-center">
                <div className="w-full flex flex-col gap-xl">
                  <div className="flex flex-col gap-md">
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
                    <p data-design-text-token="body-lg" className="font-body text-body-lg text-sand-text text-pretty">
                      Mỗi chiếc Harmonia được hoàn thiện thủ công theo đơn đặt hàng riêng, mang đến không gian sống biệt lập trên mặt nước cùng dịch vụ quản lý và vận hành trọn gói tại vịnh Hạ Long.
                    </p>
                  </div>
                  <div data-component-id="table-standard" data-component-type="table" data-component-variant="standard" className="w-full">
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
          <BookingSection submitted={submitted} onSubmit={handleBookingSubmit} />
          <SiteFooter />
        </div>
      </div>
    </>
  );
}

export default HomePage;
