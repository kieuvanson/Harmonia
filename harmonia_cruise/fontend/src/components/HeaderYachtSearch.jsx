import { useEffect, useId, useRef, useState } from 'react';
import { useLanguage } from '../i18n/useLanguage.js';

function HeaderYachtSearch({ onSubmit, compact = false }) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const inputId = useId();
  const panelId = `${inputId}-panel`;

  useEffect(() => {
    function handlePointerDown(event) {
      if (!containerRef.current?.contains(event.target)) setIsOpen(false);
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

  useEffect(() => {
    if (compact && isOpen) inputRef.current?.focus();
  }, [compact, isOpen]);

  function handleSubmit(event) {
    onSubmit(event);
    setIsOpen(false);
  }

  function renderSearchForm(className) {
    return (
      <form onSubmit={handleSubmit} className={className}>
        <label htmlFor={inputId} className="sr-only">{t('Tìm du thuyền')}</label>
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          name="searchQuery"
          placeholder={t('Tìm du thuyền')}
          className="min-w-0 flex-1 border-0 bg-transparent px-3 py-1 font-body text-body-md text-on-cream-ground placeholder:text-sand-text/70 focus:ring-0"
        />
        <button
          type="submit"
          aria-label={t('Tìm du thuyền')}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] bg-teak text-on-teak transition-colors hover:bg-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze"
        >
          <span className="material-symbols-outlined text-xl" aria-hidden="true">search</span>
        </button>
      </form>
    );
  }

  if (!compact) {
    return renderSearchForm(
      'flex h-10 w-44 items-center gap-1 rounded-[4px] border border-outline-hairline bg-cream-ground px-1 transition-colors focus-within:border-bronze xl:w-56'
    );
  }

  return (
    <div ref={containerRef} className="relative flex items-center">
      <button
        type="button"
        aria-label={t('Tìm du thuyền')}
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex h-8 w-7 items-center justify-center rounded-sm transition-colors hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze"
      >
        <span className="material-symbols-outlined text-xl" aria-hidden="true">search</span>
      </button>
      {isOpen && (
        <div
          id={panelId}
          className="fixed left-4 top-[72px] z-[70] w-[calc(100vw-32px)] lg:right-lg lg:w-80"
        >
          {renderSearchForm(
            'flex h-12 w-full items-center gap-1 rounded-[4px] border border-champagne/80 bg-cream-ground px-1 text-on-cream-ground shadow-[0_8px_24px_rgba(34,26,22,0.16)]'
          )}
        </div>
      )}
    </div>
  );
}

export default HeaderYachtSearch;
