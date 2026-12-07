function BookingSection({ onSubmit, submitted, compact = false, bookingRequest = null }) {
  const requestNote = bookingRequest
    ? `${bookingRequest.cabinCount} cabin · Khung giờ mong muốn: ${bookingRequest.preferredTime}`
    : '';

  return (
    <section
      id="booking"
      className={`flex items-center bg-[#E8DDCE] text-on-sand-surface ${
        compact ? 'flex-none py-2xl lg:py-3xl' : 'flex-1 py-section lg:py-section-lg'
      }`}
    >
      <div className={`max-w-3xl mx-auto px-lg lg:px-2xl flex flex-col ${compact ? 'gap-lg' : 'gap-2xl'}`}>
        <div data-reveal className="text-center flex flex-col gap-sm">
          <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">ĐẶT LỊCH TƯ VẤN</span>
          <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-on-sand-surface">
            Kết nối cùng cố vấn riêng
          </h2>
          <p data-design-text-token="body-md" className="font-body text-body-md text-sand-text">
            Đội ngũ Harmonia sẽ liên hệ xác nhận tình trạng cabin và khung giờ phù hợp với yêu cầu của quý khách.
          </p>
        </div>

        <form
          key={bookingRequest ? `${bookingRequest.cabinCount}-${bookingRequest.preferredDate}-${bookingRequest.preferredTime}` : 'default'}
          data-reveal
          style={{ transitionDelay: '100ms' }}
          onSubmit={onSubmit}
          className={`flex flex-col border border-outline-hairline bg-cream-ground shadow-[0_16px_48px_rgba(34,26,22,0.06)] ${
            compact ? 'gap-lg p-lg md:p-xl' : 'gap-xl p-xl md:p-2xl'
          }`}
        >
          <div className={`grid grid-cols-1 md:grid-cols-2 ${compact ? 'gap-lg' : 'gap-xl'}`}>
            <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">Họ tên</span>
              <input type="text" name="fullName" required placeholder="Nguyễn Minh Quân" className="w-full bg-transparent border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground placeholder-sand-text/60 focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change" />
            </label>
            <label data-component-id="input-field-tel" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">Số điện thoại</span>
              <input type="tel" name="phone" inputMode="numeric" required placeholder="0912 345 678" className="w-full bg-transparent border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground placeholder-sand-text/60 focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change" />
            </label>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-2 ${compact ? 'gap-lg' : 'gap-xl'}`}>
            <label data-component-id="input-field-select" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">Nhu cầu</span>
              <select name="interest" className="w-full bg-cream-ground border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change">
                <option value="charter">Thuê tàu</option>
                <option value="purchase">Mua tàu</option>
                <option value="investment">Tư vấn đầu tư</option>
              </select>
            </label>
            <label data-component-id="input-field-date" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">Ngày dự kiến</span>
              <input type="date" name="preferredDate" defaultValue={bookingRequest?.preferredDate ?? ''} className="w-full bg-transparent border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change" />
            </label>
          </div>

          <label data-component-id="input-field-notes" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
            <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">Ghi chú</span>
            <input type="text" name="notes" defaultValue={requestNote} placeholder="Số lượng khách hoặc yêu cầu riêng về hành trình" className="w-full bg-transparent border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground placeholder-sand-text/60 focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change" />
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
              <span data-design-text-token="label-lg">Gửi yêu cầu</span>
            </button>
            <p className={`${submitted ? '' : 'hidden'} font-body text-body-md text-bronze text-center`} role="status">
              Cảm ơn quý khách. Cố vấn riêng của Harmonia Cruise sẽ liên hệ trong thời gian sớm nhất.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

export default BookingSection;
