import React, { useEffect, useRef, useState } from 'react';
import harmoniaLogo from '../../images/harmonia-logo-teak.png';
import HeaderYachtSearch from './HeaderYachtSearch.jsx';
import { useLanguage } from '../i18n/useLanguage.js';

const menuItems = [
  { label: 'Bộ sưu tập', href: '#collection', homeHref: '/#collection' },
  { label: 'Hành trình', href: '#charter', homeHref: '/#charter' },
  { label: 'Nội thất', href: '#interior', homeHref: '/#interior' },
  { label: 'Harmonia Club', href: '#booking', homeHref: '/#booking' },
  { label: 'Liên hệ riêng', href: '#booking', homeHref: '/#booking' }
];

function FlagIcon({ language, compact = false }) {
  const flagClassName = compact
    ? 'h-[11px] w-4 overflow-hidden rounded-[2px]'
    : 'h-4 w-6 overflow-hidden rounded-[2px]';

  if (language === 'vi') {
    return (
      <svg viewBox="0 0 30 20" className={flagClassName} aria-hidden="true">
        <rect width="30" height="20" fill="#DA251D" />
        <path d="m15 3 1.5 4.6H21l-3.7 2.8 1.4 4.5-3.7-2.8-3.7 2.8 1.4-4.5L9 7.6h4.5L15 3Z" fill="#FF0" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 60 30" className={flagClassName} aria-hidden="true">
      <rect width="60" height="30" fill="#012169" />
      <path d="m0 0 60 30M60 0 0 30" stroke="#FFF" strokeWidth="6" />
      <path d="m0 0 60 30M60 0 0 30" stroke="#C8102E" strokeWidth="2.4" />
      <path d="M30 0v30M0 15h60" stroke="#FFF" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="5" />
    </svg>
  );
}

function LanguageSwitcher({ compact = false }) {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const switcherRef = useRef(null);

  useEffect(() => {
    function handlePointerDown(event) {
      if (!switcherRef.current?.contains(event.target)) setIsOpen(false);
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') setIsOpen(false);
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const languages = [
    { code: 'vi', label: 'Tiếng Việt' },
    { code: 'en', label: 'English' }
  ];

  return (
    <div ref={switcherRef} className={`relative ${compact ? '' : 'lg:ml-8'}`}>
      <button
        type="button"
        aria-label={t('Ngôn ngữ')}
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => setIsOpen((open) => !open)}
        className={`inline-flex h-10 items-center justify-center rounded-sm font-label uppercase tracking-[1px] transition-colors hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze ${
          compact ? 'w-[42px] gap-[2px] px-0 text-[9px]' : 'gap-2 px-2 text-xs'
        }`}
      >
        <FlagIcon language={language} compact={compact} />
        <span>{language === 'vi' ? 'VI' : 'EN'}</span>
        <span className={`material-symbols-outlined ${compact ? 'text-xs' : 'text-base'}`} aria-hidden="true">expand_more</span>
      </button>
      {isOpen && (
        <div
          role="group"
          aria-label={t('Chọn ngôn ngữ')}
          className="absolute right-0 top-full z-[80] mt-2 min-w-36 border border-outline-hairline bg-cream-ground p-1 text-on-cream-ground shadow-[0_8px_24px_rgba(34,26,22,0.16)]"
        >
          {languages.map(({ code, label }) => (
            <button
              key={code}
              type="button"
              aria-pressed={language === code}
              onClick={() => {
                setLanguage(code);
                setIsOpen(false);
              }}
              className={`flex w-full items-center gap-2 px-3 py-2 text-left font-body text-sm transition-colors hover:bg-sand-surface ${
                language === code ? 'text-teak' : 'text-on-cream-ground'
              }`}
            >
              <FlagIcon language={code} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function SiteHeader({ isHome = false, logoRef, scrolled = true, onYachtSearchSubmit }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useLanguage();
  const headerClassName = isHome
    ? `fixed top-0 inset-x-0 z-50 transition-colors duration-header-transition ease-header-transition ${
      scrolled
        ? 'bg-cream-ground text-on-cream-ground border-b border-outline-hairline'
        : 'bg-transparent text-on-scrim-dark'
    }`
    : 'fixed top-0 inset-x-0 z-50 bg-cream-ground text-on-cream-ground border-b border-outline-hairline';

  function getHref(item) {
    return !isHome && item.homeHref ? item.homeHref : item.href;
  }

  return (
    <header
      id="site-header"
      className={`${headerClassName} max-lg:bg-cream-ground max-lg:text-on-cream-ground max-lg:border-b max-lg:border-outline-hairline`}
    >
      <div className="relative w-full px-lg max-md:px-md lg:pl-[50px] lg:pr-[30px] h-20 max-lg:h-[72px] flex items-center justify-between gap-lg">
        <div className="lg:hidden flex items-center gap-[2px]">
          <button
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            type="button"
            aria-label={t(menuOpen ? 'Đóng menu' : 'Mở menu')}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex items-center justify-center w-10 max-md:w-8 h-10 transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
          </button>
          <LanguageSwitcher compact />
        </div>

        <a
          ref={logoRef}
          href={isHome ? '#hero' : '/'}
          className="shrink-0 max-lg:absolute max-lg:left-1/2 max-lg:-translate-x-1/2"
        >
          <img
            src={harmoniaLogo}
            alt="Harmonia"
            className={`site-header-logo max-lg:w-[64px] max-lg:h-[48px] max-md:w-[56px] max-md:h-[42px]${isHome && !scrolled ? ' site-header-logo--light' : ''}`}
          />
        </a>

        <nav aria-label={t('Điều hướng chính')} className="hidden lg:flex items-center gap-lg xl:gap-2xl">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={getHref(item)}
              className="font-label text-label-lg uppercase hover:text-champagne transition-colors duration-state-change ease-state-change"
            >
              <span data-design-text-token="label-lg">{t(item.label)}</span>
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-md">
          {onYachtSearchSubmit && <HeaderYachtSearch onSubmit={onYachtSearchSubmit} />}
          <LanguageSwitcher />
          <a
            href="/login"
            aria-label={t('Đăng nhập')}
            className="inline-flex h-10 w-9 items-center justify-center rounded-sm transition-colors duration-state-change ease-state-change hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">account_circle</span>
          </a>
        </div>

        <div className="lg:hidden flex items-center gap-xs">
          {onYachtSearchSubmit && <HeaderYachtSearch onSubmit={onYachtSearchSubmit} />}
          <a
            href="/login"
            aria-label={t('Đăng nhập')}
            className="inline-flex h-10 w-8 items-center justify-center transition-colors duration-state-change ease-state-change hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze"
          >
            <span className="material-symbols-outlined">account_circle</span>
          </a>
          <a
            href="tel:0888622255"
            aria-label={t('Gọi Harmonia')}
            className="inline-flex h-10 w-8 items-center justify-center transition-colors duration-state-change ease-state-change hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze"
          >
            <span className="material-symbols-outlined">call</span>
          </a>
        </div>
      </div>

      <div className={`${menuOpen ? '' : 'hidden'} lg:hidden bg-cream-ground text-on-cream-ground border-b border-outline-hairline px-lg py-xl`}>
        <div className="flex flex-col gap-lg">
          {menuItems.map((item) => (
            <a
              key={item.label}
              onClick={() => setMenuOpen(false)}
              href={getHref(item)}
              className="font-label text-label-lg uppercase text-on-cream-ground"
            >
              <span data-design-text-token="label-lg">{t(item.label)}</span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
