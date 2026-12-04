import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import cruiseAngle from '../images/cruise-angle.jpg';
import cruiseDeck from '../images/cruise-deck.jpg';
import cruiseProfile from '../images/cruise-profile.jpg';
import cruiseSide from '../images/cruise-side.jpg';
import harmoniaLogo from '../images/harmonia-logo-teak.png';
import SiteHeader from './components/SiteHeader.jsx';

const specifications = [
  ['Chiều dài', '38.5 m'],
  ['Sức chứa', '12 khách · 5 cabin'],
  ['Năm đóng', '2025'],
  ['Tình trạng', 'Liên hệ']
];

const yachts = [
  {
    name: 'Harmonia 32',
    image: cruiseProfile,
    description: 'Phiên bản tinh gọn dành cho những chuyến du ngoạn gia đình riêng tư.'
  },
  {
    name: 'Harmonia 38',
    image: cruiseSide,
    description: 'Thiết kế cân bằng hoàn hảo giữa boong tắm nắng và phòng khách toàn cảnh.'
  },
  {
    name: 'Harmonia 45',
    image: cruiseAngle,
    description: 'Kỳ hạm tầm xa dành cho những hải trình dài ngày và tiếp đón thượng khách.'
  }
];

const charterSteps = [
  {
    number: '01',
    icon: 'route',
    title: 'Chọn lịch trình',
    description: 'Tùy chọn tuyến tham quan vịnh Hạ Long, Lan Hạ hoặc Bái Tử Long theo nhịp thời gian riêng.'
  },
  {
    number: '02',
    icon: 'bed',
    title: 'Chọn cabin',
    description: 'Sắp xếp phòng suite chủ nhân và các cabin khách với tầm nhìn biển không giới hạn.'
  },
  {
    number: '03',
    icon: 'tune',
    title: 'Cá nhân hóa',
    description: 'Thực đơn đầu bếp riêng, rượu vang tuyển chọn và các hoạt động tĩnh dưỡng trên boong.'
  },
  {
    number: '04',
    icon: 'sailing',
    title: 'Lên tàu',
    description: 'Đón tiếp kín đáo tại bến cảng riêng Bãi Cháy và bắt đầu kỳ nghỉ trọn vẹn.'
  }
];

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
  const [scrolled, setScrolled] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
    if (!logo || !logo.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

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

      ['left', 'right'].forEach((side) => {
        const panel = document.createElement('div');
        panel.setAttribute('aria-hidden', 'true');
        Object.assign(panel.style, {
          position: 'fixed',
          top: '0',
          bottom: '0',
          width: '50vw',
          backgroundColor: '#090909',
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

      logoAnimation.onfinish = removeIntro;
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
          <section id="hero" className="home-scroll-section relative flex items-end justify-center overflow-hidden bg-scrim-dark">
            <img
              src={cruiseSide}
              alt="Du thuyền Harmonia màu trắng đang chạy giữa vịnh đá vôi Hạ Long ban ngày"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-scrim-dark/80 via-scrim-dark/25 to-scrim-dark/55" aria-hidden="true" />
            <div className="relative z-10 max-w-4xl mx-auto px-lg lg:px-3xl pb-3xl pt-section-lg text-center flex flex-col items-center gap-lg">
              <h1
                data-component-id="typography-display"
                data-component-type="typography"
                data-component-variant="display"
                data-design-text-token="display-lg"
                className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-scrim-dark text-balance"
              >
                Hành trình của sự hài hòa
              </h1>
              <p
                data-component-id="typography-body"
                data-component-type="typography"
                data-component-variant="body"
                data-design-text-token="body-lg"
                className="font-body text-body-lg text-on-scrim-dark/90 max-w-xl text-pretty"
              >
                Nghệ thuật du ngoạn riêng tư giữa kỳ quan vịnh di sản, nơi tĩnh lặng gặp gỡ tinh hoa chế tác hàng hải.
              </p>
              <a
                href="#collection"
                data-component-id="button-secondary"
                data-component-type="button"
                data-component-variant="secondary"
                className="mt-sm inline-flex items-center justify-center border border-on-scrim-dark text-on-scrim-dark px-2xl py-md uppercase font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-on-scrim-dark hover:text-scrim-dark focus-visible:outline focus-visible:outline-1 focus-visible:outline-champagne"
              >
                <span data-design-text-token="label-lg">Khám phá hành trình</span>
              </a>
            </div>
          </section>

          <section id="ownership" className="home-scroll-section bg-white text-on-cream-ground">
            <div className="home-ownership-grid grid grid-cols-1 lg:grid-cols-2 items-stretch">
              <div data-reveal className="relative min-h-[480px] lg:min-h-[720px] lg:ml-[1px] bg-white overflow-hidden">
                <img
                  src={cruiseAngle}
                  alt="Du thuyền Harmonia nhìn chéo từ phía trước"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div data-reveal style={{ transitionDelay: '100ms' }} className="px-lg py-section lg:px-3xl lg:py-section-lg flex flex-col justify-center">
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
                    <div className="w-full aspect-[4/3] overflow-hidden bg-outline-hairline">
                      <img src={yacht.image} alt={`Du thuyền ${yacht.name}`} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-xl flex flex-col flex-1 justify-between gap-lg">
                      <div className="flex flex-col gap-sm">
                        <h3 data-design-text-token="title-md" className="font-title text-title-md uppercase text-on-cream-ground">{renderYachtName(yacht.name)}</h3>
                        <p data-design-text-token="body-md" className="font-body text-body-md text-sand-text text-balance">{yacht.description}</p>
                      </div>
                      <footer className="flex flex-col gap-md pt-md border-t border-outline-hairline">
                        <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">Giá theo yêu cầu</span>
                        <a href="#booking" className="inline-flex items-center gap-sm font-label text-sm font-medium tracking-[1.5px] uppercase text-teak hover:text-on-cream-ground hover:underline underline-offset-4 transition-colors duration-state-change ease-state-change">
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

          <section id="interior" className="home-scroll-section relative flex items-center bg-scrim-dark overflow-hidden">
            <img
              src={cruiseDeck}
              alt="Toàn cảnh boong tàu Harmonia nhìn từ trên cao"
              className="absolute inset-0 w-full h-full object-cover object-center"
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
          <section id="booking" className="flex-1 flex items-center bg-espresso-surface text-on-espresso-surface py-8 lg:py-10">
            <div className="max-w-3xl mx-auto px-lg lg:px-2xl flex flex-col gap-2xl">
              <div data-reveal className="text-center flex flex-col gap-sm">
                <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-champagne">ĐẶT LỊCH TƯ VẤN</span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-espresso-surface">
                  Kết nối cùng cố vấn riêng
                </h2>
                <p data-design-text-token="body-md" className="font-body text-body-md text-on-espresso-surface/80">
                  Quý khách vui lòng để lại thông tin để đội ngũ Harmonia liên hệ sắp xếp buổi trải nghiệm tàu hoặc lịch trình riêng.
                </p>
              </div>

              <form data-reveal style={{ transitionDelay: '100ms' }} onSubmit={handleBookingSubmit} className="flex flex-col gap-xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-xl">
                  <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-champagne">Họ tên</span>
                    <input type="text" name="fullName" required placeholder="Nguyễn Minh Quân" className="w-full bg-transparent border-0 border-b border-outline-espresso px-0 py-sm font-body text-body-md text-on-espresso-surface placeholder-champagne/40 focus:border-champagne focus:ring-0 transition-colors duration-state-change ease-state-change" />
                  </label>
                  <label data-component-id="input-field-tel" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-champagne">Số điện thoại</span>
                    <input type="tel" name="phone" inputMode="numeric" required placeholder="0912 345 678" className="w-full bg-transparent border-0 border-b border-outline-espresso px-0 py-sm font-body text-body-md text-on-espresso-surface placeholder-champagne/40 focus:border-champagne focus:ring-0 transition-colors duration-state-change ease-state-change" />
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-xl">
                  <label data-component-id="input-field-select" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-champagne">Nhu cầu</span>
                    <select name="interest" className="w-full bg-espresso-surface border-0 border-b border-outline-espresso px-0 py-sm font-body text-body-md text-on-espresso-surface focus:border-champagne focus:ring-0 transition-colors duration-state-change ease-state-change">
                      <option value="charter">Thuê tàu</option>
                      <option value="purchase">Mua tàu</option>
                      <option value="investment">Tư vấn đầu tư</option>
                    </select>
                  </label>
                  <label data-component-id="input-field-date" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
                    <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-champagne">Ngày dự kiến</span>
                    <input type="date" name="preferredDate" className="w-full bg-transparent border-0 border-b border-outline-espresso px-0 py-sm font-body text-body-md text-on-espresso-surface focus:border-champagne focus:ring-0 transition-colors duration-state-change ease-state-change" />
                  </label>
                </div>

                <label data-component-id="input-field-notes" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
                  <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-champagne">Ghi chú</span>
                  <input type="text" name="notes" placeholder="Số lượng khách hoặc yêu cầu riêng về hành trình" className="w-full bg-transparent border-0 border-b border-outline-espresso px-0 py-sm font-body text-body-md text-on-espresso-surface placeholder-champagne/40 focus:border-champagne focus:ring-0 transition-colors duration-state-change ease-state-change" />
                </label>

                <div className="pt-md flex flex-col items-center gap-md">
                  <button
                    data-component-id="button-primary-champagne"
                    data-component-type="button"
                    data-component-variant="primary"
                    type="submit"
                    className="inline-flex items-center justify-center border border-champagne text-on-espresso-surface bg-espresso-surface px-3xl py-md uppercase font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-champagne hover:text-on-champagne focus-visible:outline focus-visible:outline-1 focus-visible:outline-champagne"
                  >
                    <span data-design-text-token="label-lg">Gửi yêu cầu</span>
                  </button>
                  <p className={`${submitted ? '' : 'hidden'} font-body text-body-md text-champagne text-center`} role="status">
                    Cảm ơn quý khách. Cố vấn riêng của Harmonia Cruise sẽ liên hệ trong thời gian sớm nhất.
                  </p>
                </div>
              </form>
            </div>
          </section>

          <footer className="bg-cream-ground text-on-cream-ground border-t border-outline-hairline py-6 lg:py-8">
            <div className="max-w-7xl mx-auto px-lg lg:px-3xl grid grid-cols-1 md:grid-cols-4 gap-2xl">
              <div data-reveal className="flex flex-col gap-sm">
                <img src={harmoniaLogo} alt="Harmonia" className="site-footer-logo" />
                <p data-design-text-token="body-md" className="font-body text-body-md text-on-cream-ground">Công ty TNHH Hương Anh Cruises</p>
                <p data-design-text-token="body-md" className="font-body text-body-md text-sand-text">Tổ 10B, khu 4A, phường Bãi Cháy, tỉnh Quảng Ninh</p>
              </div>

              <div data-reveal style={{ transitionDelay: '80ms' }} className="flex flex-col gap-md">
                <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">Khám phá</span>
                <ul className="flex flex-col gap-sm">
                  <li><a href="#ownership" className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">Sở hữu du thuyền</span></a></li>
                  <li><a href="#collection" className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">Bộ sưu tập</span></a></li>
                  <li><a href="#interior" className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">Nội thất chế tác</span></a></li>
                </ul>
              </div>

              <div data-reveal style={{ transitionDelay: '160ms' }} className="flex flex-col gap-md">
                <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">Dịch vụ</span>
                <ul className="flex flex-col gap-sm">
                  <li><a href="#charter" className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">Thuê tàu riêng</span></a></li>
                  <li><a href="#booking" className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">Tư vấn đầu tư</span></a></li>
                  <li><a href="#booking" className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">Quản lý vận hành</span></a></li>
                </ul>
              </div>

              <div data-reveal style={{ transitionDelay: '240ms' }} className="flex flex-col gap-md">
                <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">Liên hệ</span>
                <ul className="flex flex-col gap-sm">
                  <li>
                    <a href="tel:0888622255" className="font-body text-body-md text-on-cream-ground tabular-nums hover:text-teak transition-colors duration-state-change ease-state-change">
                      <span data-design-text-token="body-md">Hotline: 0888.62.2255</span>
                    </a>
                  </li>
                  <li><span data-design-text-token="body-md" className="font-body text-body-md text-sand-text">Bãi Cháy, Hạ Long, Quảng Ninh</span></li>
                </ul>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}

function App() {
  return <HomePage />;
}

export default App;
