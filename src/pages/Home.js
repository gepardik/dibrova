import React from 'react';
import { useTranslation } from 'react-i18next';
import useSeo from '../hooks/useSeo';
import Reviews from '../components/Reviews';

const Home = () => {
  const { t } = useTranslation();
  useSeo({ title: t('seo.homeTitle'), description: t('seo.homeDescription') });

  return (
    <div className="home">
      <div className="home__hero">
        <img src="/images/ensemble-hero.jpg" alt="DIBROVA Ensemble" className="home__hero-image" />
      </div>
      <img src="/images/oak_leafe.svg" alt="" className="home__background-leaf" aria-hidden="true" />
      <div className="home__content">
        <h1 className="home__heading" translate="no">{t('home.heading')}</h1>
        <h2 className="home__title" translate='no'>{t('home.title')}</h2>
        <div 
          translate="no"
          className="home__description"
          dangerouslySetInnerHTML={{ __html: t('home.description') }}
        />
      </div>
      <Reviews />
    </div>
  );
};

export default Home; 