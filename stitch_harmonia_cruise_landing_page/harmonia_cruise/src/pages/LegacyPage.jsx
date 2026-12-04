import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import parse, { attributesToProps, domToReact } from 'html-react-parser';
import cruiseAngle from '../../images/cruise-angle.jpg';
import cruiseDeck from '../../images/cruise-deck.jpg';
import cruiseProfile from '../../images/cruise-profile.jpg';
import cruiseSide from '../../images/cruise-side.jpg';
import SiteHeader from '../components/SiteHeader.jsx';
import purchaseDesktop from '../../../harmonia_cruise_mua_t_u/code.html?raw';
import purchaseMobile from '../../../harmonia_cruise_mua_t_u_mobile/code.html?raw';
import detailDesktop from '../../../harmonia_38_chi_ti_t_du_thuy_n/code.html?raw';
import detailMobile from '../../../harmonia_38_chi_ti_t_mobile/code.html?raw';

const pageOptions = {
  purchase: {
    title: 'Harmonia Cruise — Sở hữu & Mua du thuyền',
    desktop: purchaseDesktop,
    mobile: purchaseMobile
  },
  detail: {
    title: 'Harmonia 38 — Chi tiết du thuyền',
    desktop: detailDesktop,
    mobile: detailMobile
  }
};

const zoneDescriptions = {
  bow: 'Khu vực mũi tàu nổi bật với hồ bơi vô cực hướng vịnh, quầy bar ngoài trời và các vòm cabana nan gỗ đón gió biển.',
  salon: 'Khoang trung tâm gồm phòng khách toàn cảnh, quầy bar trần gỗ teak uốn cong và khu vực ẩm thực riêng tư 12 khách.',
  stern: 'Boong lái phía sau tích hợp hồ bơi thư giãn thứ hai, sàn gỗ teak hạ thủy và khu vực đón trả khách bằng xuồng cao tốc.'
};

const allImages = [cruiseSide, cruiseProfile, cruiseAngle, cruiseDeck];

function getLocalImage(alt = '', index = 0, pageKind = 'purchase') {
  const description = alt.toLocaleLowerCase('vi');
  if (pageKind === 'detail') {
    if (description.includes('mạn')) return cruiseSide;
    if (description.includes('góc mũi') || description.includes('góc ba phần tư')) return cruiseAngle;
    if (description.includes('boong') || description.includes('mặt bằng') || description.includes('trên cao')) return cruiseDeck;
    if (description.includes('nội thất') || description.includes('bar') || description.includes('lounge')) return cruiseProfile;
  }
  if (description.includes('nội thất') || description.includes('lounge') || description.includes('quầy bar') || description.includes('cabin')) {
    return cruiseDeck;
  }
  if (description.includes('trên cao') || description.includes('mặt bằng') || description.includes('boong') || description.includes('hồ bơi')) {
    return cruiseDeck;
  }
  if (description.includes('mạn') || description.includes('thân trắng') || description.includes('nhìn ngang')) {
    return cruiseSide;
  }
  if (description.includes('mũi') || description.includes('góc')) return cruiseAngle;
  return allImages[index % allImages.length];
}

function updateClasses(className, add = [], remove = []) {
  const classes = new Set((className || '').split(/\s+/).filter(Boolean));
  remove.forEach((classNameToRemove) => classes.delete(classNameToRemove));
  add.forEach((classNameToAdd) => classes.add(classNameToAdd));
  return [...classes].join(' ');
}

function mapPageLink(href) {
  if (!href) return href;
  if (href.includes('harmonia-detail') || href.includes('HarmoniaDetail.html')) {
    return '/harmonia_38_chi_ti_t_du_thuy_n';
  }
  if (href.includes('harmonia-landing') || href.includes('HarmoniaCruise.html')) {
    return `/${href.includes('#') ? href.slice(href.indexOf('#')) : ''}`;
  }
  return href;
}

function getBodyMarkup(html) {
  const match = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  return match ? match[1].replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '') : '';
}

function LegacyPage({ pageKind, mobileVariant = false }) {
  const page = pageOptions[pageKind];
  const source = mobileVariant ? page.mobile : page.desktop;
  const bodyMarkup = useMemo(() => getBodyMarkup(source), [source]);
  const [submitted, setSubmitted] = useState(false);
  const [fleetFilter, setFleetFilter] = useState('all');
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [specTab, setSpecTab] = useState('dimensions');
  const [zone, setZone] = useState('bow');
  const [mainImage, setMainImage] = useState(cruiseSide);

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    document.title = page.title;
    const scrollBar = document.getElementById('scroll-progress');
    const sections = document.querySelectorAll('main section:not(:first-child)');
    let observer;

    function updateProgress() {
      if (!scrollBar) return;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = documentHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / documentHeight)) : 0;
      scrollBar.style.transform = `scaleX(${progress})`;
    }

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-waiting');
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

      sections.forEach((section) => {
        section.classList.add('luxury-reveal');
        if (section.getBoundingClientRect().top > window.innerHeight * 0.95) {
          section.classList.add('is-waiting');
        }
        observer.observe(section);
      });
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', updateProgress);
      observer?.disconnect();
    };
  }, [page.title]);

  const content = useMemo(() => {
    let imageIndex = 0;
    const options = {
      replace(node) {
        if (node.type !== 'tag') return undefined;
        if (node.name === 'header') return React.createElement(React.Fragment);

        const attrs = node.attribs || {};
        const props = attributesToProps(attrs);
        const children = domToReact(node.children || [], options);

        if (node.name === 'img') {
          const image = attrs.id === 'detail-main-img'
            ? mainImage
            : getLocalImage(attrs.alt, imageIndex, pageKind);
          imageIndex += 1;
          node.attribs.src = image;
          return undefined;
        }

        if (node.name === 'a') {
          const href = mapPageLink(attrs.href);
          return React.createElement('a', { ...props, href }, children);
        }

        if (node.name === 'button' && attrs['data-fleet-filter']) {
          const selected = fleetFilter === attrs['data-fleet-filter'];
          return React.createElement('button', {
            ...props,
            className: selected
              ? updateClasses(props.className, ['border-teak', 'text-teak'], ['border-transparent', 'text-sand-text'])
              : updateClasses(props.className, ['border-transparent', 'text-sand-text'], ['border-teak', 'text-teak']),
            onClick: () => setFleetFilter(attrs['data-fleet-filter'])
          }, children);
        }

        if (node.name === 'article' && attrs['data-fleet-tags']) {
          const tags = attrs['data-fleet-tags'].split(/\s+/);
          const hidden = fleetFilter !== 'all' && !tags.includes(fleetFilter);
          return React.createElement('article', {
            ...props,
            className: hidden ? updateClasses(props.className, ['hidden']) : props.className
          }, children);
        }

        if (node.name === 'button' && attrs['data-gallery-filter']) {
          const selected = galleryFilter === attrs['data-gallery-filter'];
          return React.createElement('button', {
            ...props,
            className: selected
              ? updateClasses(props.className, ['border-teak', 'text-teak'], ['border-transparent', 'text-sand-text'])
              : updateClasses(props.className, ['border-transparent', 'text-sand-text'], ['border-teak', 'text-teak']),
            onClick: () => setGalleryFilter(attrs['data-gallery-filter'])
          }, children);
        }

        if (node.name === 'figure' && attrs['data-category']) {
          const hidden = galleryFilter !== 'all' && attrs['data-category'] !== galleryFilter;
          return React.createElement('figure', {
            ...props,
            className: hidden ? updateClasses(props.className, ['hidden']) : props.className
          }, children);
        }

        if (node.name === 'button' && attrs['data-spec-tab']) {
          const selected = specTab === attrs['data-spec-tab'];
          return React.createElement('button', {
            ...props,
            'aria-selected': selected,
            className: selected
              ? updateClasses(props.className, ['text-on-sand-surface', 'border-b', 'border-on-sand-surface'], ['text-sand-text'])
              : updateClasses(props.className, ['text-sand-text'], ['text-on-sand-surface', 'border-b', 'border-on-sand-surface']),
            onClick: () => setSpecTab(attrs['data-spec-tab'])
          }, children);
        }

        if (node.name === 'div' && attrs.id?.startsWith('spec-panel-')) {
          const panelName = attrs.id.replace('spec-panel-', '');
          const hidden = specTab !== panelName;
          return React.createElement('div', {
            ...props,
            className: hidden ? updateClasses(props.className, ['hidden']) : updateClasses(props.className, [], ['hidden'])
          }, children);
        }

        if (node.name === 'button' && attrs['data-zone']) {
          const selected = zone === attrs['data-zone'];
          return React.createElement('button', {
            ...props,
            className: selected
              ? updateClasses(props.className, ['bg-teak', 'text-on-teak'], ['border', 'border-outline-hairline', 'text-sand-text'])
              : updateClasses(props.className, ['border', 'border-outline-hairline', 'text-sand-text'], ['bg-teak', 'text-on-teak']),
            onClick: () => setZone(attrs['data-zone'])
          }, children);
        }

        if (node.name === 'p' && attrs.id === 'zone-description') {
          return React.createElement('p', props, zoneDescriptions[zone]);
        }

        if (node.name === 'button' && attrs.class?.split(/\s+/).includes('thumb-btn')) {
          const thumbnail = getLocalImage(attrs['data-alt'], imageIndex, 'detail');
          return React.createElement('button', {
            ...props,
            'aria-pressed': mainImage === thumbnail,
            onClick: () => setMainImage(thumbnail)
          }, children);
        }

        if (node.name === 'form') {
          return React.createElement('form', {
            ...props,
            onSubmit: (event) => {
              event.preventDefault();
              event.currentTarget.reset();
              setSubmitted(true);
            }
          }, children);
        }

        if (node.name === 'p' && (attrs.id?.includes('confirmation') || attrs.id?.includes('confirm'))) {
          return React.createElement('p', {
            ...props,
            className: submitted ? updateClasses(props.className, [], ['hidden']) : props.className
          }, children);
        }

        return undefined;
      }
    };

    return parse(bodyMarkup, options);
  }, [bodyMarkup, pageKind, submitted, fleetFilter, galleryFilter, specTab, zone, mainImage]);

  return (
    <div className="legacy-page min-h-screen flex flex-col bg-cream-ground text-on-cream-ground font-body antialiased selection:bg-champagne selection:text-on-champagne">
      <SiteHeader />
      {pageKind === 'detail' && <div className="h-20 shrink-0" aria-hidden="true" />}
      {content}
    </div>
  );
}

export default LegacyPage;
