import { Link } from 'react-router-dom';
import { Hexagon, Instagram, Facebook, Twitter } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './Footer.css';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <Hexagon className="logo-icon" />
            <span>FURNI</span>
          </Link>
          <p className="text-muted" style={{ marginTop: '1rem', maxWidth: '300px' }}>
            {t('footer.slogan')}
          </p>
        </div>
        
        <div className="footer-links">
          <h4>{t('footer.nav')}</h4>
          <Link to="/">{t('nav.home')}</Link>
          <Link to="/catalog">{t('nav.catalog')}</Link>
          <Link to="/contact">{t('nav.contact')}</Link>
        </div>

        <div className="footer-links">
          <h4>{t('footer.contact')}</h4>
          <p className="text-muted">123 Timber Lane</p>
          <p className="text-muted">Craftsmanship City, CW 90210</p>
          <p className="text-muted">contact@furni-custom.com</p>
          <p className="text-muted">+1 (555) 123-4567</p>
        </div>

        <div className="footer-social">
          <h4>{t('footer.follow')}</h4>
          <div className="social-icons">
            <a href="#" aria-label="Instagram"><Instagram /></a>
            <a href="#" aria-label="Facebook"><Facebook /></a>
            <a href="#" aria-label="Twitter"><Twitter /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p className="text-muted text-center flex justify-center items-center gap-2">
            © {new Date().getFullYear()} {t('footer.rights')} 
          </p>
        </div>
      </div>
    </footer>
  );
}
