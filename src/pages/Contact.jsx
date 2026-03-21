import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './Contact.css';

export default function Contact() {
  const { t } = useTranslation();
  return (
    <div className="contact-page container section-padding">
      <div className="page-header">
        <h1 className="page-title">{t('contact.title')}</h1>
        <p className="page-subtitle text-muted">{t('contact.sub')}</p>
      </div>

      <div className="contact-grid">
        {/* Contact Info */}
        <div className="contact-info animate-fade-in">
          <div className="info-block">
            <h3 className="flex items-center gap-2"><MapPin className="text-primary" /> {t('contact.location')}</h3>
            <p className="text-muted text-indent">123 Timber Lane<br/>Craftsmanship City, CW 90210</p>
          </div>
          
          <div className="info-block">
            <h3 className="flex items-center gap-2"><Phone className="text-primary" /> {t('contact.phone')}</h3>
            <p className="text-muted text-indent">+1 (555) 123-4567<br/>Mon-Fri from 9am to 6pm</p>
          </div>
          
          <div className="info-block">
            <h3 className="flex items-center gap-2"><Mail className="text-primary" /> {t('contact.email')}</h3>
            <p className="text-muted text-indent">contact@furni-custom.com<br/>design@furni-custom.com</p>
          </div>

          <div className="info-block">
            <h3 className="flex items-center gap-2"><Clock className="text-primary" /> {t('contact.hours')}</h3>
            <p className="text-muted text-indent" dangerouslySetInnerHTML={{ __html: t('contact.hours_desc') }}></p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="contact-form-wrapper animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group grid grid-cols-2" style={{ gap: '1.5rem' }}>
              <div className="input-field">
                <label htmlFor="firstName">{t('contact.form.fname')}</label>
                <input type="text" id="firstName" />
              </div>
              <div className="input-field">
                <label htmlFor="lastName">{t('contact.form.lname')}</label>
                <input type="text" id="lastName" />
              </div>
            </div>
            
            <div className="form-group input-field">
              <label htmlFor="email">{t('contact.form.email_full')}</label>
              <input type="email" id="email" />
            </div>

            <div className="form-group input-field">
              <label htmlFor="projectType">{t('contact.form.ptype')}</label>
              <select id="projectType">
                <option value="kitchen">{t('contact.form.opts.kitchen')}</option>
                <option value="wardrobe">{t('contact.form.opts.wardrobe')}</option>
                <option value="living">{t('contact.form.opts.living')}</option>
                <option value="other">{t('contact.form.opts.other')}</option>
              </select>
            </div>
            
            <div className="form-group input-field">
              <label htmlFor="message">{t('contact.form.pdetails')}</label>
              <textarea id="message" rows="5"></textarea>
            </div>
            
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              {t('contact.form.send')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
