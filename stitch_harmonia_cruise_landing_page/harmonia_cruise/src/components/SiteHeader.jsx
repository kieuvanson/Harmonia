import React, { useState } from 'react';

const menuItems = [
  { label: 'Mua tàu', href: '/harmonia_cruise_mua_t_u#fleet' },
  { label: 'Harmonia 38', href: '/harmonia_38_chi_ti_t_du_thuy_n' },
  { label: 'Thuê tàu', href: '#charter', homeHref: '/#charter' },
  { label: 'Nội thất', href: '#interior', homeHref: '/#interior' }
];

function SiteHeader({ isHome = false, logoRef, scrolled = true }) {
  const [menuOpen, setMenuOpen] = useState(false);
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
    <header id="site-header" className={headerClassName}>
      <div className="w-full px-lg lg:pl-[50px] lg:pr-[30px] h-20 flex items-center justify-between gap-lg">
        <a
          ref={logoRef}
          href={isHome ? '#hero' : '/'}
          className="font-display text-headline-md uppercase tracking-widest shrink-0"
        >
          <span data-design-text-token="headline-md">HARMONIA</span>
        </a>

        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-2xl">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={getHref(item)}
              className="font-label text-label-lg uppercase hover:text-champagne transition-colors duration-state-change ease-state-change"
            >
              <span data-design-text-token="label-lg">{item.label}</span>
            </a>
          ))}
          <a
            href="#booking"
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            className="inline-flex items-center justify-center bg-teak text-on-teak px-xl py-sm uppercase font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-champagne hover:text-on-champagne focus-visible:outline focus-visible:outline-1 focus-visible:outline-champagne"
          >
            <span data-design-text-token="label-lg">Đặt lịch</span>
          </a>
        </nav>

        <button
          data-component-id="button-icon"
          data-component-type="button"
          data-component-variant="icon"
          type="button"
          aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 transition-colors duration-state-change ease-state-change"
        >
          <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      <div className={`${menuOpen ? '' : 'hidden'} md:hidden bg-cream-ground text-on-cream-ground border-b border-outline-hairline px-lg py-xl`}>
        <div className="flex flex-col gap-lg">
          {menuItems.map((item) => (
            <a
              key={item.label}
              onClick={() => setMenuOpen(false)}
              href={getHref(item)}
              className="font-label text-label-lg uppercase text-on-cream-ground"
            >
              <span data-design-text-token="label-lg">{item.label}</span>
            </a>
          ))}
          <a
            onClick={() => setMenuOpen(false)}
            href="#booking"
            className="inline-flex items-center justify-center bg-teak text-on-teak px-xl py-md uppercase font-label text-label-lg"
          >
            <span data-design-text-token="label-lg">Đặt lịch</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
