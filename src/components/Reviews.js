import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';

// Чётное число, чтобы ряды по две карточки были полными
const PAGE_SIZE = 4;

const SOURCE_ICONS = {
  facebook: 'fa-brands fa-facebook',
  youtube: 'fa-brands fa-youtube',
  messenger: 'fa-solid fa-comment',
  email: 'fa-solid fa-envelope',
  website: 'fa-solid fa-globe',
  in_person: 'fa-solid fa-user',
  other: 'fa-solid fa-quote-left'
};

const ReviewCard = ({ review, lang }) => {
  const { t } = useTranslation();
  const [showOriginal, setShowOriginal] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [isLong, setIsLong] = useState(false);
  const textRef = useRef(null);

  const isForeign = review.originalLang !== lang;
  const text = showOriginal ? review.originalText : review.text;
  const iconClass = SOURCE_ICONS[review.source] || SOURCE_ICONS.other;

  // Длинный отзыв обрезается до нескольких строк; кнопка появляется, только если текст не помещается
  useEffect(() => {
    const el = textRef.current;
    if (!el) return undefined;
    const check = () => {
      if (!expanded) setIsLong(el.scrollHeight > el.clientHeight + 2);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [text, expanded]);

  return (
    <figure className="review-card">
      <blockquote
        ref={textRef}
        className={`review-card__text${expanded ? '' : ' review-card__text--clamped'}`}
      >
        {text}
      </blockquote>

      {(isLong || expanded) && (
        <button
          type="button"
          className="review-card__more"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
        >
          {expanded ? t('reviews.showLess') : t('reviews.readMore')}
        </button>
      )}

      {isForeign && review.isTranslated && (
        <button
          type="button"
          className="review-card__toggle"
          onClick={() => setShowOriginal((v) => !v)}
        >
          {showOriginal ? t('reviews.showTranslation') : t('reviews.showOriginal')}
        </button>
      )}
      {isForeign && !review.isTranslated && (
        <span className="review-card__lang-note">
          {t('reviews.reviewLanguage')}: {t(`reviews.languages.${review.originalLang}`)}
        </span>
      )}

      <figcaption className="review-card__author">
        <span className="review-card__name">{review.author}</span>
        {review.note && <span className="review-card__note">{review.note}</span>}
        <span className="review-card__meta">
          <i className={iconClass} aria-hidden="true" />
          {t(`reviews.sources.${review.source}`)}
          {review.date && ` · ${review.date}`}
          {review.sourceUrl && (
            <>
              {' · '}
              <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer">
                {t('reviews.viewSource')}
              </a>
            </>
          )}
        </span>
      </figcaption>
    </figure>
  );
};

const Reviews = () => {
  const { t, i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage || i18n.language || 'ru').split('-')[0];

  const [reviews, setReviews] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async (offset) => {
    setLoading(true);
    try {
      const response = await fetch(
        `/api/reviews.php?lang=${lang}&limit=${PAGE_SIZE}&offset=${offset}`
      );
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      setReviews((prev) => (offset === 0 ? data.reviews : [...prev, ...data.reviews]));
      setTotal(data.total);
    } catch (err) {
      // Если отзывы не загрузились, блок просто не показывается
      console.error('Reviews loading error:', err);
    } finally {
      setLoading(false);
    }
  }, [lang]);

  useEffect(() => {
    load(0);
  }, [load]);

  if (reviews.length === 0) return null;

  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <h2 id="reviews-title" className="reviews__title">{t('reviews.title')}</h2>
      <div className="reviews__list">
        {reviews.map((review) => (
          <ReviewCard key={`${review.id}-${lang}`} review={review} lang={lang} />
        ))}
      </div>
      {reviews.length < total && (
        <button
          type="button"
          className="reviews__more"
          onClick={() => load(reviews.length)}
          disabled={loading}
        >
          {t('reviews.showMore')}
        </button>
      )}
    </section>
  );
};

export default Reviews;
