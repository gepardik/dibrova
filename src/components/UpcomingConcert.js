import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { stripHtml, formatPrice } from '../hooks/useSeo';

const LOCALES = { ru: 'ru-RU', et: 'et-EE', en: 'en-GB', uk: 'uk-UA' };

// "19.12.2026" → { day: "19", monthYear: "декабря 2026", weekday: "суббота" }
const formatDate = (dateStr, lang) => {
  const [d, m, y] = String(dateStr || '').split('.').map(Number);
  if (!y) return null;
  const date = new Date(y, m - 1, d);
  const locale = LOCALES[lang] || 'ru-RU';
  try {
    const parts = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long' }).formatToParts(date);
    const month = (parts.find((p) => p.type === 'month') || {}).value || '';
    const weekday = new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(date);
    return { day: String(d), monthYear: `${month} ${y}`, weekday };
  } catch (e) {
    return { day: String(d), monthYear: `${String(m).padStart(2, '0')}.${y}`, weekday: '' };
  }
};

const UpcomingConcert = ({ concert }) => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage || i18n.language || 'ru').split('-')[0];
  const date = formatDate(concert.date, lang);
  const image = concert.image && !/^(https?:)?\//.test(concert.image) ? `/${concert.image}` : concert.image;
  const description = stripHtml(concert.description);
  const priceText = formatPrice(concert.price, t('concerts.free'));

  return (
    <article className="upcoming-concert">
      {image && (
        <Link to={`/concerts/${concert.id}`} className="upcoming-concert__poster">
          <img src={image} alt={concert.title} />
        </Link>
      )}

      <div className="upcoming-concert__body">
        {date && (
          <div className="upcoming-concert__date">
            <span className="upcoming-concert__day">{date.day}</span>
            <span className="upcoming-concert__month">
              {date.monthYear}
              <span className="upcoming-concert__weekday">
                {date.weekday}{concert.time ? `, ${concert.time}` : ''}
              </span>
            </span>
          </div>
        )}

        <h2 className="upcoming-concert__title">
          <Link to={`/concerts/${concert.id}`}>{concert.title}</Link>
        </h2>

        <p className="upcoming-concert__venue">
          <i className="fa-solid fa-location-dot" aria-hidden="true" />
          {concert.venue}
        </p>

        {priceText && (
          <p className="upcoming-concert__price">
            <i className="fa-solid fa-ticket" aria-hidden="true" />
            {priceText}
          </p>
        )}

        {description && <p className="upcoming-concert__description">{description}</p>}

        <div className="upcoming-concert__actions">
          {concert.ticketLink && (
            <a
              href={concert.ticketLink}
              target="_blank"
              rel="noopener noreferrer"
              className="upcoming-concert__button upcoming-concert__button--primary"
            >
              {t('concerts.buyTickets')}
            </a>
          )}
          <Link to={`/concerts/${concert.id}`} className="upcoming-concert__button">
            {t('concerts.moreInfo')}
          </Link>
        </div>
      </div>
    </article>
  );
};

export default UpcomingConcert;
