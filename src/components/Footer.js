import React from 'react';
import { useTranslation } from 'react-i18next';

const EMAIL = 'dibrova@dibrova.ee';
const PHONE = '+372 5674 9715';
const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=100095216659393';
const YOUTUBE_URL = 'https://www.youtube.com/@dibrova_tallinn';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__contacts">
          <a href={`mailto:${EMAIL}`} className="footer__link">
            <i className="fa-solid fa-envelope" aria-hidden="true" />
            {EMAIL}
          </a>
          <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="footer__link">
            <i className="fa-solid fa-phone" aria-hidden="true" />
            {PHONE}
          </a>
          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="footer__link">
            <i className="fa-brands fa-facebook-f" aria-hidden="true" />
            Facebook
          </a>
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="footer__link">
            <i className="fa-brands fa-youtube" aria-hidden="true" />
            YouTube
          </a>
        </div>
        <div className="footer__copy" translate="no">
          © DIBROVA {new Date().getFullYear()} · {t('footer.tagline')}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
