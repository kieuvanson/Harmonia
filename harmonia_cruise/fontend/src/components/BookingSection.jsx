function BookingSection({ onSubmit, submitted }) {
  return (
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

        <form data-reveal style={{ transitionDelay: '100ms' }} onSubmit={onSubmit} className="flex flex-col gap-xl">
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
  );
}

export default BookingSection;
