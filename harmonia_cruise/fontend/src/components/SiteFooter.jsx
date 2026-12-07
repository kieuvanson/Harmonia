import harmoniaLogo from '../../images/harmonia-logo-teak.png';
import { useLanguage } from '../i18n/useLanguage.js';

function SiteFooter({ isHome = true }) {
  const { t } = useLanguage();
  const getHref = (href) => (isHome ? href : `/${href}`);

  return (
    <footer className="bg-cream-ground text-on-cream-ground border-t border-outline-hairline py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-lg lg:px-3xl grid grid-cols-1 md:grid-cols-4 gap-2xl">
        <div data-reveal className="flex flex-col gap-sm">
          <img src={harmoniaLogo} alt="Harmonia" className="site-footer-logo" />
          <p data-design-text-token="body-md" className="font-body text-body-md text-on-cream-ground">{t('Công ty TNHH Hương Anh Cruises')}</p>
          <p data-design-text-token="body-md" className="font-body text-body-md text-sand-text">{t('Tổ 10B, khu 4A, phường Bãi Cháy, tỉnh Quảng Ninh')}</p>
          <p data-design-text-token="body-md" className="font-body text-body-md text-sand-text">{t('Du thuyền Harmonia — vận hành tại vịnh Hạ Long')}</p>
        </div>

        <div data-reveal style={{ transitionDelay: '80ms' }} className="flex flex-col gap-md">
          <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('Khám phá')}</span>
          <ul className="flex flex-col gap-sm">
            <li><a href={getHref('#yacht')} className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">{t('Con tàu Harmonia')}</span></a></li>
            <li><a href={getHref('#pricing')} className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">{t('Bảng giá')}</span></a></li>
            <li><a href={getHref('#itineraries')} className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">{t('Tuyến đường')}</span></a></li>
            <li><a href={getHref('#interior')} className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">{t('Nội thất & không gian')}</span></a></li>
          </ul>
        </div>

        <div data-reveal style={{ transitionDelay: '160ms' }} className="flex flex-col gap-md">
          <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('Dịch vụ')}</span>
          <ul className="flex flex-col gap-sm">
            <li><a href={getHref('#charter')} className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">{t('Cách thuê')}</span></a></li>
            <li><a href={getHref('#booking')} className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">{t('Thực đơn theo yêu cầu')}</span></a></li>
            <li><a href={getHref('#booking')} className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">{t('Trang trí sinh nhật')}</span></a></li>
            <li><a href={getHref('#booking')} className="font-body text-body-md text-sand-text hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"><span data-design-text-token="body-md">{t('Đón tại sân bay')}</span></a></li>
          </ul>
        </div>

        <div data-reveal style={{ transitionDelay: '240ms' }} className="flex flex-col gap-md">
          <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('Liên hệ')}</span>
          <ul className="flex flex-col gap-sm">
            <li>
              <a href="tel:0888622255" className="font-body text-body-md text-on-cream-ground tabular-nums hover:text-teak transition-colors duration-state-change ease-state-change">
                <span data-design-text-token="body-md">{t('Hotline')}: 0888.62.2255</span>
              </a>
            </li>
            <li><span data-design-text-token="body-md" className="font-body text-body-md text-sand-text">{t('Bãi Cháy, Hạ Long, Quảng Ninh')}</span></li>
            <li>
              <a href="#booking" className="font-body text-body-md text-teak hover:text-on-cream-ground transition-colors duration-state-change ease-state-change">
                <span data-design-text-token="body-md">{t('Đặt chuyến')}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
