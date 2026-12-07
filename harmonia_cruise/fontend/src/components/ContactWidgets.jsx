import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/useLanguage.js';

const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/DuLichHaLong.DuThuyen', icon: 'facebook', surface: 'bg-[rgba(24,119,242,0.1)]', color: 'text-[#1877F2]' },
  { label: 'Zalo', href: 'https://zalo.me/0888622255', icon: 'zalo', surface: 'bg-[rgba(0,104,255,0.1)]', color: 'text-[#0068FF]' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@huonganhtourist', icon: 'tiktok', surface: 'bg-[rgba(17,24,39,0.08)]', color: 'text-[#344054]' },
  { label: 'YouTube', href: 'https://www.youtube.com/@huonganhtourist2346/videos', icon: 'youtube', surface: 'bg-[rgba(230,33,23,0.1)]', color: 'text-[#E62117]' }
];

function SocialIcon({ type }) {
  if (type === 'zalo') {
    return <span className="social-contact-icon inline-flex h-9 w-9 items-center justify-center rounded-full border border-current font-label text-[10px] font-semibold">Zalo</span>;
  }

  if (type === 'facebook') {
    return (
      <span className="social-contact-icon inline-flex h-9 w-9 items-center justify-center rounded-full border border-current">
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path fill="currentColor" d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
        </svg>
      </span>
    );
  }

  if (type === 'tiktok') {
    return (
      <span className="social-contact-icon inline-flex h-9 w-9 items-center justify-center rounded-full border border-current">
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path fill="currentColor" d="M19.6 8.2a6.4 6.4 0 0 1-3.9-1.3v7.3a5.7 5.7 0 1 1-5.7-5.7c.4 0 .8 0 1.2.1v3.2a2.6 2.6 0 1 0 1.4 2.4V2.5h3.1c.2 2 1.8 3.6 3.9 3.8v1.9Z" />
        </svg>
      </span>
    );
  }

  return (
    <span className="social-contact-icon inline-flex h-9 w-9 items-center justify-center rounded-full border border-current">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path fill="currentColor" d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.7 12 4.7 12 4.7s-5.9 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.7.5 7.6.5 7.6.5s5.9 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8ZM10 15.3V8.7l5.7 3.3-5.7 3.3Z" />
      </svg>
    </span>
  );
}

function getDemoReply(message) {
  const query = message.toLocaleLowerCase('vi');

  if (query.includes('giá') || query.includes('chi phí') || query.includes('price') || query.includes('cost')) {
    return 'Chi phí tùy theo mẫu du thuyền, thời gian và lịch trình. Quý khách vui lòng gọi hotline để được cố vấn báo giá cụ thể.';
  }
  if (query.includes('thuê') || query.includes('lịch trình') || query.includes('charter') || query.includes('itinerary')) {
    return 'Harmonia có thể tư vấn lịch trình riêng theo nhu cầu. Quý khách có thể gọi hotline để trao đổi trực tiếp với cố vấn.';
  }
  if (query.includes('mua') || query.includes('sở hữu') || query.includes('purchase') || query.includes('ownership')) {
    return 'Cảm ơn quý khách quan tâm đến việc sở hữu du thuyền. Vui lòng gọi hotline để được tư vấn chi tiết về các mẫu tàu.';
  }

  return 'Cảm ơn quý khách đã nhắn tin. Đây là phản hồi tự động trong bản demo; để được hỗ trợ trực tiếp, vui lòng gọi hotline 0888 62 2255.';
}

function ContactWidgets({ waitForIntro = false }) {
  const { t } = useLanguage();
  const [socialsOpen, setSocialsOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messageDraft, setMessageDraft] = useState('');
  const [widgetsVisible, setWidgetsVisible] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'assistant',
      text: 'Xin chào, Harmonia có thể hỗ trợ quý khách chọn du thuyền và thiết kế hải trình riêng.',
      translated: true
    }
  ]);

  useEffect(() => {
    let visibilityTimeout;
    const revealAfterIntro = () => {
      visibilityTimeout = window.setTimeout(() => setWidgetsVisible(true), 720);
    };

    if (!waitForIntro || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealAfterIntro();
    } else {
      window.addEventListener('harmonia:intro-complete', revealAfterIntro, { once: true });
    }

    return () => {
      window.clearTimeout(visibilityTimeout);
      window.removeEventListener('harmonia:intro-complete', revealAfterIntro);
    };
  }, [waitForIntro]);

  if (!widgetsVisible) return null;

  function handleChatSubmit(event) {
    event.preventDefault();
    const text = messageDraft.trim();
    if (!text) return;

    setMessages((currentMessages) => [
      ...currentMessages,
      { sender: 'visitor', text, translated: false },
      { sender: 'assistant', text: getDemoReply(text), translated: true }
    ]);
    setMessageDraft('');
  }

  return (
    <>
      <div
        className="contact-widget-enter contact-widget-enter--social fixed bottom-lg left-lg z-[70] flex flex-col items-center gap-sm"
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') setSocialsOpen(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') setSocialsOpen(false);
        }}
      >
        {socialsOpen && (
          <nav
            id="social-contact-links"
            aria-label={t('Kết nối với Harmonia')}
            className="social-contact-menu flex flex-col items-center gap-2.5 rounded-full border border-outline-hairline bg-cream-ground p-sm shadow-[0_8px_28px_rgba(34,26,22,0.2)]"
          >
            {socialLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t('Harmonia trên')} ${link.label}`}
                title={link.label}
                data-social-network={link.icon}
                style={{ animationDelay: `${(socialLinks.length - index - 1) * 80}ms` }}
                className={`social-contact-link inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze ${link.surface} ${link.color}`}
              >
                <SocialIcon type={link.icon} />
              </a>
            ))}
          </nav>
        )}
        <button
          type="button"
          aria-label={t(socialsOpen ? 'Đóng liên hệ mạng xã hội' : 'Mở liên hệ mạng xã hội')}
          aria-expanded={socialsOpen}
          aria-controls="social-contact-links"
          onClick={() => setSocialsOpen((open) => !open)}
          className="social-contact-toggle relative isolate inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#A3A3A3] text-[#1F2937] transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#176B70]"
        >
          <span className="material-symbols-outlined relative z-10 text-2xl" aria-hidden="true">
            {socialsOpen ? 'close' : 'more_horiz'}
          </span>
        </button>
      </div>

      <aside className="contact-widget-enter contact-widget-enter--chat fixed bottom-lg right-lg z-[70] flex flex-col items-end gap-md">
        <section
          role="dialog"
          aria-label={t('Liên hệ với Harmonia Cruise')}
          aria-hidden={!chatOpen}
          inert={!chatOpen}
          className={`w-[min(360px,calc(100vw-32px))] origin-bottom-right overflow-hidden border border-outline-hairline bg-cream-ground shadow-[0_12px_40px_rgba(34,26,22,0.24)] transition-all duration-300 ease-out motion-reduce:transition-none ${
            chatOpen
              ? 'translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none translate-y-3 scale-95 opacity-0'
          }`}
        >
            <div className="flex items-center justify-between border-b border-outline-hairline bg-white px-lg py-md text-on-cream-ground">
              <div>
                <p className="font-label text-label-sm uppercase">Harmonia Cruise</p>
                <p className="mt-xs font-body text-[11px] text-sand-text">{t('Trợ lý Harmonia · Bản demo')}</p>
              </div>
              <button
                type="button"
                aria-label={t('Đóng hộp liên hệ')}
                onClick={() => setChatOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-sand-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze"
              >
                <span className="material-symbols-outlined" aria-hidden="true">close</span>
              </button>
            </div>
            <div className="flex flex-col gap-md p-md sm:p-lg">
              <p className="font-body text-[11px] leading-relaxed text-sand-text">
                {t('Bản demo: tin nhắn chưa được chuyển tới nhân viên.')}
              </p>
              <div className="flex max-h-60 flex-col gap-md overflow-y-auto pr-xs" aria-live="polite" aria-relevant="additions">
                {messages.map((message, index) => (
                  <div key={`${message.sender}-${index}`} className={`flex ${message.sender === 'visitor' ? 'justify-end' : 'justify-start'}`}>
                    <p className={`max-w-[88%] border px-md py-sm font-body text-body-md ${
                      message.sender === 'visitor'
                        ? 'border-outline-hairline bg-sand-surface text-on-cream-ground'
                        : 'border-outline-hairline bg-white text-on-cream-ground'
                    }`}
                    >
                      {message.translated ? t(message.text) : message.text}
                    </p>
                  </div>
                ))}
              </div>
              <form onSubmit={handleChatSubmit} className="flex items-center gap-sm border-t border-outline-hairline pt-md">
                <input
                  type="text"
                  value={messageDraft}
                  onChange={(event) => setMessageDraft(event.target.value)}
                  aria-label={t('Nhập tin nhắn')}
                  placeholder={t('Nhập tin nhắn...')}
                  className="min-w-0 flex-1 border border-outline-hairline bg-white px-md py-sm font-body text-body-md text-on-cream-ground placeholder-sand-text/60 focus:border-bronze focus:ring-0"
                />
                <button
                  type="submit"
                  disabled={!messageDraft.trim()}
                  aria-label={t('Gửi tin nhắn')}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-outline-hairline bg-champagne text-on-champagne transition-colors hover:bg-[#D8C09A] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">send</span>
                </button>
              </form>
              <div className="flex items-center justify-between gap-sm">
                <a
                  href="tel:0888622255"
                  className="inline-flex items-center gap-sm font-body text-body-md text-sand-text hover:text-on-cream-ground"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">call</span>
                  0888 62 2255
                </a>
                <a
                  href="#booking"
                  onClick={() => setChatOpen(false)}
                  className="font-label text-label-sm uppercase text-sand-text hover:text-on-cream-ground"
                >
                  {t('Đặt tư vấn')}
                </a>
              </div>
            </div>
        </section>
        <button
          type="button"
          aria-expanded={chatOpen}
          aria-label={t(chatOpen ? 'Đóng hộp liên hệ' : 'Liên hệ với chúng tôi')}
          onClick={() => setChatOpen((open) => !open)}
          className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-outline-hairline bg-cream-ground text-on-cream-ground shadow-[0_8px_28px_rgba(34,26,22,0.2)] transition-transform duration-300 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze motion-reduce:transition-none"
        >
          <span className="material-symbols-outlined text-2xl" aria-hidden="true">
            {chatOpen ? 'close' : 'chat_bubble_outline'}
          </span>
        </button>
      </aside>
    </>
  );
}

export default ContactWidgets;
