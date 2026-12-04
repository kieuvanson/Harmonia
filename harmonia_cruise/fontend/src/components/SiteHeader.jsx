import React, { useState } from 'react';
import harmoniaLogo from '../../images/harmonia-logo-teak.png';

const menuItems = [
  { label: 'Mua du thuyền', href: '#ownership', homeHref: '/#ownership' },
  { label: 'Thuê du thuyền', href: '#charter', homeHref: '/#charter' },
  { label: 'Đăng ký hội viên', href: '#booking', homeHref: '/#booking' },
  { label: 'Đặt lịch', href: '#booking', homeHref: '/#booking' }
];

function CartIcon() {
  return (
    <span
      role="img"
      aria-label="Giỏ hàng"
      className="site-header-cart-icon inline-flex h-10 w-10 items-center justify-center text-current hover:text-champagne transition-colors duration-state-change ease-state-change"
    >
      <span aria-hidden="true" className="material-symbols-outlined text-2xl">shopping_cart</span>
    </span>
  );
}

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
          className="shrink-0"
        >
          <img
            src={harmoniaLogo}
            alt="Harmonia"
            className={`site-header-logo${isHome && !scrolled ? ' site-header-logo--light' : ''}`}
          />
        </a>

        <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-2xl">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={getHref(item)}
              className="font-label text-label-lg uppercase hover:text-champagne transition-colors duration-state-change ease-state-change"
            >
              <span data-design-text-token="label-lg">{item.label}</span>
            </a>
          ))}
          <CartIcon />
        </nav>

        <div className="lg:hidden flex items-center gap-md">
          <CartIcon />
          <button
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            type="button"
            aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex items-center justify-center w-10 h-10 transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
          </button>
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
              <span data-design-text-token="label-lg">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

export default SiteHeader;
