import { useEffect } from 'react';

export const SITE_URL = 'https://dibrova.ee';

const absUrl = (path) => new URL(path, SITE_URL + '/').href;

// Цена из админки: "15" → "15 €", "0" → «бесплатно», а готовый текст ("15,70 € – 26,10 €") — как есть
export const formatPrice = (price, freeLabel) => {
  const value = String(price ?? '').trim();
  if (!value) return null;
  if (value === '0') return freeLabel;
  return /^\d+([.,]\d+)?$/.test(value) ? `${value} €` : value;
};

export const stripHtml = (html = '') =>
  String(html).replace(/<[^>]*>/g, ' ').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

/**
 * Заголовок вкладки, meta description, Open Graph и (необязательно)
 * структурированные данные JSON-LD для текущей страницы.
 */
const useSeo = ({ title, description, image, jsonLd } = {}) => {
  useEffect(() => {
    if (!title) return;
    document.title = title;
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:url', SITE_URL + window.location.pathname);
    if (description) {
      setMeta('name', 'description', description);
      setMeta('property', 'og:description', description);
    }
    if (image) setMeta('property', 'og:image', absUrl(image));
  }, [title, description, image]);

  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : null;
  useEffect(() => {
    if (!jsonLdText) return undefined;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = jsonLdText;
    document.head.appendChild(script);
    return () => script.remove();
  }, [jsonLdText]);
};

// Смещение часового пояса Таллина (+02:00 зимой, +03:00 летом) на дату
const tallinnOffset = (y, m, d) => {
  try {
    const part = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Europe/Tallinn',
      timeZoneName: 'longOffset'
    })
      .formatToParts(new Date(`${y}-${m}-${d}T12:00:00Z`))
      .find((p) => p.type === 'timeZoneName');
    const match = part && part.value.match(/GMT([+-]\d{2}:\d{2})/);
    if (match) return match[1];
  } catch (e) {
    // старые браузеры — используем значение по умолчанию
  }
  const month = Number(m);
  return month >= 4 && month <= 10 ? '+03:00' : '+02:00';
};

/** Концерт из API → разметка schema.org MusicEvent для Google */
export const concertToEvent = (concert, pageUrl, fallbackDescription = '') => {
  const [d, m, y] = String(concert.date || '').split('.');
  if (!y) return null;
  const time = concert.time || '00:00';

  const event = {
    '@context': 'https://schema.org',
    '@type': 'MusicEvent',
    name: concert.title,
    startDate: `${y}-${m}-${d}T${time}:00${tallinnOffset(y, m, d)}`,
    // Время окончания неизвестно — указываем день окончания (концерт заканчивается в тот же день)
    endDate: `${y}-${m}-${d}`,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: concert.venue,
      address: {
        '@type': 'PostalAddress',
        streetAddress: concert.venue,
        addressCountry: 'EE'
      }
    },
    performer: { '@type': 'MusicGroup', name: 'DIBROVA', url: SITE_URL },
    organizer: { '@type': 'Organization', name: 'DIBROVA', url: SITE_URL },
    url: pageUrl
  };

  const description = stripHtml(concert.description) || fallbackDescription;
  if (description) event.description = description.slice(0, 500);
  if (concert.image) event.image = [absUrl(concert.image)];

  if (concert.ticketLink || concert.price) {
    const offer = {
      '@type': 'Offer',
      url: concert.ticketLink || pageUrl,
      availability: 'https://schema.org/InStock',
      // Билеты доступны с момента публикации концерта на сайте
      validFrom: concert.createdAt || `${y}-${m}-${d}`
    };
    const priceText = String(concert.price || '');
    const num = priceText.replace(',', '.').match(/\d+(\.\d+)?/);
    if (num) {
      offer.price = num[0];
      offer.priceCurrency = 'EUR';
    } else if (/free|tasuta|бесплат|безкошт/i.test(priceText)) {
      offer.price = '0';
      offer.priceCurrency = 'EUR';
    }
    event.offers = offer;
  }

  return event;
};

export default useSeo;
