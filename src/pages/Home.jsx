import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, PenTool } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './Home.css';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-background" style={{ backgroundImage: 'url(/assets/images/hero_background.png)' }}>
          <div className="overlay"></div>
        </div>
        <div className="container hero-content animate-fade-in">
          <h1 className="hero-title" dangerouslySetInnerHTML={{ __html: t('home.hero_title') }}></h1>
          <p className="hero-subtitle">{t('home.hero_sub')}</p>
          <div className="hero-actions">
            <Link to="/catalog" className="btn-primary">
              {t('home.cta_catalog')} <ArrowRight className="ml-2" size={18} style={{ marginLeft: '8px' }} />
            </Link>
            <Link to="/contact" className="btn-outline">
              {t('home.cta_contact')}
            </Link>
          </div>
        </div>
      </section>

      <section className="features container section-padding">
        <div className="section-header text-center">
          <h2 className="text-primary">{t('home.features_title')}</h2>
          <p className="text-muted">{t('home.features_sub')}</p>
        </div>
        <div className="grid grid-cols-3">
          <div className="feature-card">
            <div className="feature-icon"><PenTool size={32} /></div>
            <h3>{t('home.feat1_title')}</h3>
            <p className="text-muted">{t('home.feat1_desc')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Star size={32} /></div>
            <h3>{t('home.feat2_title')}</h3>
            <p className="text-muted">{t('home.feat2_desc')}</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Shield size={32} /></div>
            <h3>{t('home.feat3_title')}</h3>
            <p className="text-muted">{t('home.feat3_desc')}</p>
          </div>
        </div>
      </section>

      <section className="featured-projects section-padding bg-surface">
        <div className="container">
          <div className="section-header flex justify-between items-center">
            <div>
              <h2>{t('home.proj_title')}</h2>
              <p className="text-muted">{t('home.proj_sub')}</p>
            </div>
            <Link to="/catalog" className="text-primary flex items-center gap-2" style={{ fontWeight: 500 }}>
              {t('home.proj_view_all')} <ArrowRight size={18} />
            </Link>
          </div>
          
          <div className="grid grid-cols-2">
            <Link to="/catalog?project=modern-oak-kitchen" className="card-interactive">
              <div className="card-image-wrapper">
                <img src="/assets/images/project_oak_kitchen.png" alt={t('catalog.projects.modern-oak-kitchen.title')} />
              </div>
              <div className="card-content">
                <h3>{t('catalog.projects.modern-oak-kitchen.title')}</h3>
                <p className="text-muted">{t('catalog.projects.modern-oak-kitchen.desc')}</p>
              </div>
            </Link>
            <Link to="/catalog?project=minimalist-wardrobe" className="card-interactive">
              <div className="card-image-wrapper">
                <img src="/assets/images/project_minimalist_wardrobe.png" alt={t('catalog.projects.minimalist-wardrobe.title')} />
              </div>
              <div className="card-content">
                <h3>{t('catalog.projects.minimalist-wardrobe.title')}</h3>
                <p className="text-muted">{t('catalog.projects.minimalist-wardrobe.desc')}</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-section container section-padding text-center">
        <h2>{t('home.cta_ready')}</h2>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '1rem auto 2rem' }}>
          {t('home.cta_ready_sub')}
        </p>
        <Link to="/contact" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
          {t('home.start_project')}
        </Link>
      </section>
    </div>
  );
}
