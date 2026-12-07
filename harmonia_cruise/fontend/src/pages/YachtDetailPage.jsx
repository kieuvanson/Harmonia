import { useEffect, useState } from 'react';
import BookingSection from '../components/BookingSection.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { getYachtBySlug } from '../data/homePageData.js';
import { useLanguage } from '../i18n/useLanguage.js';

function YachtDetailPage({ slug }) {
  const { t } = useLanguage();
  const yacht = getYachtBySlug(slug);
  const [submitted, setSubmitted] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeInfoTab, setActiveInfoTab] = useState('interior');
  const [activeInfoItem, setActiveInfoItem] = useState(0);
  const galleryLength = yacht ? yacht.gallery.length : 0;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!lightboxOpen || galleryLength === 0) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (event.key === 'ArrowRight') {
        setActiveImage((current) => (current + 1) % galleryLength);
      }
      if (event.key === 'ArrowLeft') {
        setActiveImage((current) => (current - 1 + galleryLength) % galleryLength);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, galleryLength]);

  if (!yacht) {
    return (
      <div className="min-h-screen bg-cream-ground text-on-cream-ground font-body flex flex-col">
        <SiteHeader />
        <main className="flex-1 flex items-center justify-center px-lg py-section text-center">
          <div className="flex flex-col items-center gap-lg">
            <span className="font-label text-label-sm uppercase text-bronze">HARMONIA CRUISE</span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase">{t('Không tìm thấy du thuyền')}</h1>
            <a href="/#collection" className="font-label text-label-lg uppercase text-teak hover:text-champagne transition-colors">
              {t('Quay lại trang chủ')}
            </a>
          </div>
        </main>
        <SiteFooter isHome={false} />
      </div>
    );
  }

  function handleBookingSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  function handleInfoTabKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    const nextTab = activeInfoTab === 'interior' ? 'services' : 'interior';
    setActiveInfoTab(nextTab);
    setActiveInfoItem(0);
    document.getElementById(`yacht-info-tab-${nextTab}`).focus();
  }

  const activeInfoItems = activeInfoTab === 'interior' ? yacht.interior : yacht.services;
  const selectedInfoItem = activeInfoItems[activeInfoItem];

  return (
    <div className="min-h-screen bg-cream-ground text-on-cream-ground font-body antialiased selection:bg-champagne selection:text-on-champagne">
      <SiteHeader />

      <main>
        <section className="relative min-h-[78svh] bg-scrim-dark overflow-hidden flex items-end">
          <picture className="absolute inset-0">
            <source media="(max-width: 767px)" srcSet={yacht.mobileImage} />
            <img
              src={yacht.gallery[0]}
              alt={`${t('Du thuyền')} ${yacht.name} ${t('ở vịnh Hạ Long')}`}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-scrim-dark/90 via-scrim-dark/25 to-scrim-dark/20" aria-hidden="true" />
          <a
            href="/#collection"
            className="absolute top-32 left-lg lg:left-3xl z-20 inline-flex items-center gap-sm rounded-full bg-scrim-dark/45 px-md py-sm font-label text-label-sm uppercase text-on-scrim-dark/90 backdrop-blur-sm transition-colors hover:text-champagne"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_back</span>
                {t('Quay lại trang chủ')}
              </a>
          <div className="relative z-10 w-full max-w-7xl mx-auto px-lg lg:px-3xl pb-2xl pt-[180px] max-md:h-[78svh] max-md:px-lg max-md:pt-0 max-md:pb-0">
            <div className="max-w-3xl flex flex-col gap-md max-md:absolute max-md:inset-x-0 max-md:bottom-sm max-md:max-w-none max-md:items-center max-md:px-lg max-md:text-center max-md:gap-sm">
              <span className="inline-flex w-fit items-center rounded-full border border-champagne/40 bg-[#241B15]/75 px-md py-xs font-label text-label-sm uppercase text-[#F3C77B] shadow-sm backdrop-blur-sm">
                {t('HỒ SƠ DU THUYỀN')}
              </span>
              <h1 className="font-headline text-display-lg-mobile md:text-display-lg uppercase text-on-scrim-dark">{yacht.name}</h1>
              <p className="font-body text-body-lg text-on-scrim-dark/85 max-w-2xl">{t(yacht.description)}</p>
              <a
                href="/#booking"
                className="mt-sm inline-flex w-fit items-center gap-sm border border-on-scrim-dark/50 px-2xl py-sm font-label text-label-lg uppercase text-on-scrim-dark transition-colors duration-state-change ease-state-change hover:border-champagne hover:text-champagne"
              >
                {t('Đặt chuyến ngay')}
                <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
              </a>
            </div>
          </div>
        </section>

        <section className="bg-cream-ground py-section lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-lg lg:px-3xl grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-3xl lg:gap-section">
            <div className="flex flex-col gap-lg">
              <div className="aspect-[4/3] bg-sand-surface overflow-hidden">
                <button
                  type="button"
                  aria-label={`${t('Phóng to hình')} ${activeImage + 1} ${t('của')} ${yacht.name}`}
                  onClick={() => setLightboxOpen(true)}
                  className="group relative block w-full h-full cursor-zoom-in"
                >
                  <img
                    key={activeImage}
                    src={yacht.gallery[activeImage]}
                    alt={`${yacht.name} - ${t('góc nhìn')} ${activeImage + 1}`}
                    className="gallery-image-transition w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-md bottom-md inline-flex h-11 w-11 items-center justify-center rounded-full border border-on-scrim-dark/35 bg-scrim-dark/70 text-on-scrim-dark shadow-md backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
                    <span className="material-symbols-outlined text-xl" aria-hidden="true">zoom_in</span>
                  </span>
                </button>
              </div>
              <div className="grid grid-cols-4 gap-sm" aria-label={t('Thư viện hình ảnh')}>
                {yacht.gallery.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    aria-label={`${t('Xem hình')} ${index + 1}`}
                    aria-pressed={activeImage === index}
                    onClick={() => setActiveImage(index)}
                    className={`aspect-[4/3] overflow-hidden border transition-colors duration-state-change ${
                      activeImage === index ? 'border-bronze' : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={image} alt="" aria-hidden="true" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center gap-2xl">
              <div className="flex flex-col gap-md">
                <span className="font-label text-label-sm uppercase text-bronze">{t('Tuyệt tác cá nhân')}</span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase">{yacht.name}</h2>
                <p className="font-body text-body-lg text-sand-text">{t(yacht.detail)}</p>
              </div>
              <div className="border-y border-outline-hairline">
                {yacht.specifications.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-lg py-md border-b last:border-b-0 border-outline-hairline">
                    <span className="font-label text-label-sm uppercase text-sand-text">{t(label)}</span>
                    <span className="font-body text-body-md text-right">{t(value)}</span>
                  </div>
                ))}
              </div>
              <a href="#booking" className="inline-flex w-fit items-center gap-sm border border-teak px-2xl py-md font-label text-label-lg uppercase text-teak hover:bg-teak hover:text-on-teak transition-colors duration-state-change ease-state-change">
                {t('Đặt chuyến ngay')}
                <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_forward</span>
              </a>
            </div>
          </div>
          {lightboxOpen && (
            <div
              className="gallery-lightbox-enter fixed inset-0 z-[100] flex items-center justify-center bg-[#100D0B]/95 p-lg backdrop-blur-sm"
              role="dialog"
              aria-modal="true"
              aria-label={`${t('Thư viện ảnh')} ${yacht.name}`}
              onClick={(event) => {
                if (event.target === event.currentTarget) setLightboxOpen(false);
              }}
            >
              <button
                type="button"
                aria-label={t('Đóng ảnh phóng to')}
                onClick={() => setLightboxOpen(false)}
                className="absolute right-lg top-lg z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-on-scrim-dark/30 bg-scrim-dark/60 text-on-scrim-dark transition-colors hover:bg-scrim-dark"
              >
                <span className="material-symbols-outlined" aria-hidden="true">close</span>
              </button>
              <button
                type="button"
                aria-label={t('Xem ảnh trước')}
                onClick={() => setActiveImage((current) => (current - 1 + yacht.gallery.length) % yacht.gallery.length)}
                className="absolute left-sm sm:left-lg z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-on-scrim-dark/30 bg-scrim-dark/60 text-on-scrim-dark transition-colors hover:bg-scrim-dark"
              >
                <span className="material-symbols-outlined" aria-hidden="true">chevron_left</span>
              </button>
              <img
                key={activeImage}
                src={yacht.gallery[activeImage]}
                alt={`${yacht.name} - ${t('góc nhìn')} ${activeImage + 1}`}
                className="gallery-image-transition max-h-[85vh] max-w-[85vw] object-contain"
              />
              <button
                type="button"
                aria-label={t('Xem ảnh tiếp theo')}
                onClick={() => setActiveImage((current) => (current + 1) % yacht.gallery.length)}
                className="absolute right-sm sm:right-lg z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-on-scrim-dark/30 bg-scrim-dark/60 text-on-scrim-dark transition-colors hover:bg-scrim-dark"
              >
                <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
              </button>
              <span className="absolute bottom-lg left-1/2 -translate-x-1/2 font-label text-label-sm tracking-widest text-on-scrim-dark/80">
                {String(activeImage + 1).padStart(2, '0')} / {String(yacht.gallery.length).padStart(2, '0')}
              </span>
            </div>
          )}
        </section>

        <section className="bg-sand-surface py-section lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-lg lg:px-3xl flex flex-col gap-3xl">
            <div className="max-w-3xl flex flex-col gap-md">
              <span className="font-label text-label-sm uppercase text-sand-text">{t('TRẢI NGHIỆM TRÊN TÀU')}</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase">
                {t('Không gian và dịch vụ trên')} {yacht.name}              </h2>
            </div>
            <div>
              <div className="mb-xl flex border-b border-outline-hairline" role="tablist" aria-label={t('Thông tin du thuyền')}>
                {[
                  ['interior', t('Nội thất')],
                  ['services', t('Dịch vụ')]
                ].map(([tab, label]) => (
                  <button
                    key={tab}
                    id={`yacht-info-tab-${tab}`}
                    type="button"
                    role="tab"
                    aria-selected={activeInfoTab === tab}
                    aria-controls="yacht-info-panel"
                    tabIndex={activeInfoTab === tab ? 0 : -1}
                    onClick={() => {
                      setActiveInfoTab(tab);
                      setActiveInfoItem(0);
                    }}
                    onKeyDown={handleInfoTabKeyDown}
                    className={`border-b-2 px-xl py-md font-label text-label-sm uppercase transition-colors duration-state-change ${
                      activeInfoTab === tab
                        ? 'border-bronze text-teak'
                        : 'border-transparent text-sand-text hover:text-teak'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div
                id="yacht-info-panel"
                role="tabpanel"
                aria-labelledby={`yacht-info-tab-${activeInfoTab}`}
                tabIndex={0}
                className="grid grid-cols-1 items-center gap-xl bg-cream-ground p-lg md:grid-cols-2 md:gap-2xl md:p-2xl"
              >
                <img
                  key={`${activeInfoTab}-${activeInfoItem}`}
                  src={selectedInfoItem.image}
                  alt={`${yacht.name} - ${t(selectedInfoItem.title)}`}
                  className="gallery-image-transition aspect-[4/3] w-full object-cover"
                />
                <div className="flex flex-col gap-lg">
                  <div className="flex items-center gap-md">
                    <span className="material-symbols-outlined text-2xl text-bronze" aria-hidden="true">
                      {activeInfoTab === 'interior' ? 'chair_alt' : 'room_service'}
                    </span>
                    <h3 className="font-label text-label-sm uppercase text-bronze">
                      {t(activeInfoTab === 'interior' ? 'Nội thất & không gian' : 'Dịch vụ riêng')}
                    </h3>
                  </div>
                  <ul className="flex flex-col">
                    {activeInfoItems.map((item, index) => (
                      <li key={item.title} className="border-b border-outline-hairline last:border-b-0">
                        <button
                          type="button"
                          aria-pressed={activeInfoItem === index}
                          onClick={() => setActiveInfoItem(index)}
                          className={`flex w-full items-start gap-md py-md text-left font-body text-body-md transition-colors duration-state-change ${
                            activeInfoItem === index ? 'text-teak' : 'text-sand-text hover:text-teak'
                          }`}
                        >
                          <span className="text-bronze" aria-hidden="true">
                            {activeInfoItem === index ? '—' : '+'}
                          </span>
                          {t(item.title)}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="flex flex-col">
          <BookingSection compact submitted={submitted} onSubmit={handleBookingSubmit} />
          <SiteFooter isHome={false} />
        </div>
      </main>
    </div>
  );
}

export default YachtDetailPage;
