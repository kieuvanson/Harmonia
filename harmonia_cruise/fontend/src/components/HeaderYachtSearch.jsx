import { useEffect, useId, useRef, useState } from 'react';
import { useLanguage } from '../i18n/useLanguage.js';

function HeaderYachtSearch({ onSubmit }) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const inputId = useId();
  const formId = `${inputId}-form`;

  useEffect(() => {
    function handlePointerDown(event) {
      if (!containerRef.current?.contains(event.target)) setIsOpen(false);
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  function handleMouseEnter() {
    setIsOpen(true);
  }

  function handleMouseLeave() {
    const ownerDocument = containerRef.current?.ownerDocument ?? document;
    if (ownerDocument.activeElement !== inputRef.current) setIsOpen(false);
  }

  function handleFormBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
  }

  function handleSubmit(event) {
    onSubmit(event);
    setIsOpen(false);
  }

  function handleTriggerClick() {
    if (isOpen) {
      inputRef.current?.focus();
      return;
    }

    setIsOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  const formClasses = [
    'absolute z-[70] flex h-10 items-center overflow-hidden bg-white',
    'transition-[width,opacity] duration-300 ease-state-change',
    'max-lg:fixed max-lg:left-4 max-lg:top-[80px] max-lg:h-12 max-lg:rounded-[4px]',
    'lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:rounded-l-[4px] lg:pr-10',
    isOpen
      ? 'w-[calc(100vw-32px)] lg:w-64 opacity-100'
      : 'w-0 opacity-0 pointer-events-none'
  ].join(' ');

  const triggerClasses = [
    'relative z-[80] inline-flex h-10 w-10 shrink-0 items-center justify-center',
    'transition-colors duration-300 ease-state-change',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze',
    isOpen
      ? 'bg-white text-bronze lg:rounded-r-[4px]'
      : 'text-inherit hover:text-bronze'
  ].join(' ');

  return (
    <div
      ref={containerRef}
      className="relative flex shrink-0 items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <form
        id={formId}
        role="search"
        aria-hidden={!isOpen}
        onSubmit={handleSubmit}
        onBlur={handleFormBlur}
        className={formClasses}
      >
        <label htmlFor={inputId} className="sr-only">{t('Tìm du thuyền')}</label>
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          name="searchQuery"
          tabIndex={isOpen ? 0 : -1}
          placeholder={t('Tìm du thuyền')}
          onFocus={() => setIsOpen(true)}
          className="min-w-0 flex-1 border-0 bg-transparent px-4 py-1 font-body text-body-md text-on-cream-ground placeholder:text-sand-text/70 focus:ring-0"
        />
        <button
          type="submit"
          tabIndex={isOpen ? 0 : -1}
          aria-label={t('Tìm du thuyền')}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] bg-teak text-on-teak transition-colors hover:bg-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-bronze lg:hidden"
        >
          <span className="material-symbols-outlined text-xl" aria-hidden="true">search</span>
        </button>
      </form>

      <button
        type="button"
        aria-label={t('Tìm du thuyền')}
        aria-expanded={isOpen}
        aria-controls={formId}
        onClick={handleTriggerClick}
        className={triggerClasses}
      >
        <span className="material-symbols-outlined text-xl" aria-hidden="true">search</span>
      </button>
    </div>
  );
}

export default HeaderYachtSearch;
