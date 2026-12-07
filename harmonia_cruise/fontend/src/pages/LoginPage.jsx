import { useState } from 'react';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { useLanguage } from '../i18n/useLanguage.js';

function LoginPage() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <div className="min-h-screen bg-cream-ground text-on-cream-ground font-body antialiased selection:bg-champagne selection:text-on-champagne">
      <SiteHeader />

      <main className="flex flex-1 items-center justify-center px-lg py-section lg:py-section-lg">
        <section className="w-full max-w-md flex flex-col gap-2xl">
          <div className="flex flex-col items-center gap-md text-center">
            <span className="font-label text-label-sm uppercase text-bronze">{t('Harmonia Club')}</span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-balance">
              {t('Đăng nhập')}
            </h1>
            <p className="font-body text-body-md text-sand-text text-pretty">
              {t('Truy cập hồ sơ du thuyền, lịch trình và yêu cầu tư vấn của bạn.')}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-xl border border-outline-hairline bg-cream-ground p-xl md:p-2xl shadow-[0_16px_48px_rgba(34,26,22,0.06)]"
          >
            <label data-component-id="input-field-text" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('Email')}</span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="ten@congty.vn"
                className="w-full bg-transparent border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground placeholder-sand-text/60 focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change"
              />
            </label>

            <label data-component-id="input-field-password" data-component-type="input-field" data-component-variant="text" className="flex flex-col gap-xs">
              <span data-design-text-token="label-sm" className="font-label text-label-sm uppercase text-bronze">{t('Mật khẩu')}</span>
              <input
                type="password"
                name="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="w-full bg-transparent border-0 border-b border-outline-hairline px-0 py-sm font-body text-body-md text-on-cream-ground placeholder-sand-text/60 focus:border-bronze focus:ring-0 transition-colors duration-state-change ease-state-change"
              />
            </label>

            <div className="flex items-center justify-between gap-md">
              <label className="flex cursor-pointer items-center gap-sm font-body text-body-md text-sand-text">
                <input
                  type="checkbox"
                  name="remember"
                  className="h-4 w-4 rounded-[2px] border-outline-hairline bg-transparent text-teak focus:border-bronze focus:ring-0"
                />
                {t('Ghi nhớ đăng nhập')}
              </label>
              <a
                href="#forgot-password"
                className="font-body text-body-md text-teak hover:text-on-cream-ground hover:underline underline-offset-4 transition-colors duration-state-change ease-state-change"
              >
                {t('Quên mật khẩu?')}
              </a>
            </div>

            <button
              data-component-id="button-primary-champagne"
              data-component-type="button"
              data-component-variant="primary"
              type="submit"
              className="inline-flex items-center justify-center border border-teak bg-teak uppercase font-label text-label-lg text-on-teak transition-colors duration-state-change ease-state-change hover:border-bronze hover:bg-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze px-3xl py-md"
            >
              <span data-design-text-token="label-lg">{t('Đăng nhập')}</span>
            </button>

            <p className={`${submitted ? '' : 'hidden'} font-body text-body-md text-bronze text-center`} role="status">
              {t('Yêu cầu đăng nhập đã được gửi. Cố vấn Harmonia sẽ liên hệ xác nhận.')}
            </p>
          </form>

          <p className="text-center font-body text-body-md text-sand-text">
            {t('Chưa có tài khoản?')}{' '}
            <a
              href="#register"
              className="font-label text-label-lg uppercase text-teak hover:text-on-cream-ground hover:underline underline-offset-4 transition-colors duration-state-change ease-state-change"
            >
              {t('Đăng ký')}
            </a>
          </p>

          <p className="text-center font-body text-body-md text-sand-text">
            <a
              href="/"
              className="inline-flex items-center gap-xs hover:text-on-cream-ground transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">arrow_back</span>
              {t('Quay lại trang chủ')}
            </a>
          </p>
        </section>
      </main>

      <SiteFooter isHome={false} />
    </div>
  );
}

export default LoginPage;
