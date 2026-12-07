import { useLanguage } from '../i18n/useLanguage.js';

function BookingSection({ onSubmit, submitted, compact = false }) {
  const { language, t } = useLanguage();

  return (
    <section
      id="booking"
      className={`flex items-center bg-[#E8DDCE] text-on-sand-surface ${
        compact ? 'flex-none py-2xl lg:py-3xl' : 'flex-1 py-section lg:py-section-lg'
      }`}
    >
      <div className={`max-w-3xl mx-auto px-lg lg:px-2xl flex flex-col ${compact ? 'gap-lg' : 'gap-2xl'}`}>
        <div data-reveal className="text-center flex flex-col gap-sm">
          <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('ĐẶT CHUYẾN')}</span>
          <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-sand-surface">
            {t('Đặt chuyến của bạn')}
          </h2>
          <p className="font-body text-body-md text-sand-text text-pretty">
            {t('Cho chúng tôi biết bạn muốn đi đâu và khi nào. Thuyền trưởng sẽ gọi lại trong vòng 30 phút để chốt tuyến và báo giá chính xác.')}
          </p>
        </div>

        <form
          data-reveal
          style={{ transitionDelay: '100ms' }}
          onSubmit={onSubmit}
          className={`flex flex-col border border-outline-hairline bg-cream-ground shadow-[0_16px_48px_rgba(34,26,22,0.06)] ${
            compact ? 'gap-lg p-lg md:p-xl' : 'gap-xl p-xl md:p-2xl'
          }`}
        >
          <div className={`grid grid-cols-1 md:grid-cols-2 ${compact ? 'gap-lg' : 'gap-xl'}`}>
            <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('Họ tên')}</span>
              <input type="text" name="fullName" required placeholder={language === 'en' ? 'e.g. Alex Nguyen' : 'Nguyễn Minh Quân'} className="w-full bg-transparent border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground placeholder-sand-text/60 focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change" />
            </label>
            <label data-component-id="input-field-tel" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('Số điện thoại')}</span>
              <input type="tel" name="phone" inputMode="numeric" required placeholder="0912 345 678" className="w-full bg-transparent border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground placeholder-sand-text/60 focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change" />
            </label>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-2 ${compact ? 'gap-lg' : 'gap-xl'}`}>
            <label data-component-id="input-field-select" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('Gói thuê')}</span>
              <select name="package" className="w-full bg-cream-ground border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change">
                <option value="hour">{t('Theo giờ — từ 3.500.000đ/giờ')}</option>
                <option value="day" selected>{t('Theo ngày — từ 22.000.000đ/ngày')}</option>
                <option value="week">{t('Theo tuần — từ 145.000.000đ/tuần')}</option>
              </select>
            </label>
            <label data-component-id="input-field-select" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('Tuyến')}</span>
              <select name="itinerary" className="w-full bg-cream-ground border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change">
                <option value="halong-classic">{t('Vịnh Hạ Long cổ điển')}</option>
                <option value="halong-hangmua">{t('Vịnh Hạ Long & Hang Múa')}</option>
                <option value="lanha">{t('Lan Hạ & Bãi Cháy')}</option>
                <option value="baitu-long">{t('Bái Tử Long nguyên đất')}</option>
                <option value="custom">{t('Tuyến riêng — tôi sẽ mô tả trong ghi chú')}</option>
              </select>
            </label>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-2 ${compact ? 'gap-lg' : 'gap-xl'}`}>
            <label data-component-id="input-field-number" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('Số khách')}</span>
              <input
                type="number"
                name="guests"
                min="1"
                max="12"
                defaultValue="2"
                required
                placeholder="2"
                className="w-full bg-transparent border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground placeholder-sand-text/60 focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change"
              />
            </label>
            <label data-component-id="input-field-date" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('Ngày dự kiến')}</span>
              <input type="date" name="preferredDate" className="w-full bg-transparent border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change" />
            </label>
          </div>

          <label data-component-id="input-field-notes" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
            <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('Ghi chú')}</span>
            <textarea
              name="notes"
              rows={3}
              placeholder={t('Dịp đặc biệt, dị ăn kiêng, đón tại sân bay...')}
              className="w-full resize-y bg-transparent border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground placeholder-sand-text/60 focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change"
            />
          </label>

          <div className={`flex flex-col items-center gap-md ${compact ? 'pt-sm' : 'pt-md'}`}>
            <button
              data-component-id="button-primary-champagne"
              data-component-type="button"
              data-component-variant="primary"
              type="submit"
              className={`inline-flex items-center justify-center border border-teak bg-teak uppercase font-label text-label-lg text-on-teak transition-colors duration-state-change ease-state-change hover:border-bronze hover:bg-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze ${
                compact ? 'px-2xl py-sm' : 'px-3xl py-md'
              }`}
            >
              <span data-design-text-token="label-lg">{t('Gửi yêu cầu')}</span>
            </button>
            <p className={`${submitted ? '' : 'hidden'} font-body text-body-md text-bronze text-center`} role="status">
              {t('Cảm ơn quý khách. Thuyền trưởng sẽ gọi lại trong vòng 30 phút để xác nhận tuyến và báo giá.')}
            </p>
            <p className="font-body text-body-md text-sand-text text-center">
              {t('Hoặc gọi trực tiếp hotline')} <a href="tel:0888622255" className="text-teak underline underline-offset-4 hover:text-on-cream-ground">0888 62 2255</a>
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

export default BookingSection;
