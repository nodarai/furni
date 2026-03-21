import { useEffect, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import './Catalog.css';
import './ProjectGallery.css';

export default function Catalog() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [lightboxImages, setLightboxImages] = useState([]);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prevImage = useCallback(() => setLightboxIdx(i => (i > 0 ? i - 1 : lightboxImages.length - 1)), [lightboxImages]);
  const nextImage = useCallback(() => setLightboxIdx(i => (i < lightboxImages.length - 1 ? i + 1 : 0)), [lightboxImages]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'ArrowRight') nextImage();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIdx, closeLightbox, prevImage, nextImage]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const projectId = params.get('project');
    setSelectedProjectId(projectId || null);
  }, [location]);

  const projects = [
    { id: "modern-oak-kitchen", image: "/assets/images/project_oak_kitchen.png" },
    { id: "minimalist-wardrobe", image: "/assets/images/project_minimalist_wardrobe.png" },
    { id: "living-room-set", image: "/assets/images/project_living_room_set.png" }
  ];

  const handleBack = () => {
    navigate('/catalog');
  };

  if (selectedProjectId && ['modern-oak-kitchen', 'minimalist-wardrobe', 'living-room-set'].includes(selectedProjectId)) {
    const projData = projects.find(p => p.id === selectedProjectId);
    // Reuse all project images as gallery items for this project
    const galleryImages = [
      projData.image,
      ...projects.filter(p => p.id !== selectedProjectId).map(p => p.image),
      projData.image,
      ...projects.filter(p => p.id !== selectedProjectId).map(p => p.image),
    ];

    return (
      <div className="project-gallery">
        <div className="container">
          <button onClick={handleBack} className="back-link" style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: '1rem', padding: 0 }}>
            <ArrowLeft size={20} /> {t('catalog.back')}
          </button>
        </div>

        <div className="container animate-fade-in">
          <h1 className="project-title text-center" style={{ marginBottom: '1rem' }}>{t(`catalog.projects.${selectedProjectId}.title`)}</h1>
          <p className="project-description text-muted text-center" style={{ marginBottom: '3rem' }}>{t(`catalog.projects.${selectedProjectId}.desc`)}</p>

          <div className="gallery-grid">
            {galleryImages.map((img, idx) => (
              <div key={idx} className="gallery-item" onClick={() => { setLightboxImages(galleryImages); setLightboxIdx(idx); }}>
                <img src={img} alt={`${t(`catalog.projects.${selectedProjectId}.title`)} - ${idx + 1}`} />
              </div>
            ))}
          </div>
        </div>

        <div className="container project-details section-padding text-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="project-meta grid grid-cols-3">
            <div className="meta-item">
              <h4>{t('catalog.client')}</h4>
              <p className="text-muted">{t(`catalog.projects.${selectedProjectId}.client`)}</p>
            </div>
            <div className="meta-item">
              <h4>{t('catalog.year')}</h4>
              <p className="text-muted">2024</p>
            </div>
            <div className="meta-item">
              <h4>{t('catalog.materials')}</h4>
              <p className="text-muted">{t(`catalog.projects.${selectedProjectId}.materials`)}</p>
            </div>
          </div>
        </div>

        {lightboxIdx !== null && (
          <div className="lightbox-overlay" onClick={closeLightbox}>
            <button className="lightbox-close" onClick={closeLightbox}><X size={28} /></button>
            <button className="lightbox-prev" onClick={(e) => { e.stopPropagation(); prevImage(); }}><ChevronLeft size={36} /></button>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <img src={lightboxImages[lightboxIdx]} alt="Enlarged view" />
            </div>
            <button className="lightbox-next" onClick={(e) => { e.stopPropagation(); nextImage(); }}><ChevronRight size={36} /></button>
            <div className="lightbox-counter">{lightboxIdx + 1} / {lightboxImages.length}</div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="catalog-page">
      <div className="page-header container">
        <h1 className="page-title">{t('catalog.title')}</h1>
        <p className="page-subtitle text-muted">{t('catalog.sub')}</p>
      </div>
      
      <div className="container section-padding pt-0">
        <div className="grid grid-cols-3 catalog-grid">
          {projects.map(proj => (
            <button key={proj.id} onClick={() => navigate(`/catalog?project=${proj.id}`)} className="card-interactive animate-fade-in" style={{ animationDelay: '0.1s', textAlign: 'left', width: '100%', padding: 0 }}>
              <div className="card-image-wrapper">
                <img src={proj.image} alt={t(`catalog.projects.${proj.id}.title`)} />
              </div>
              <div className="card-content">
                <h3>{t(`catalog.projects.${proj.id}.title`)}</h3>
                <p className="text-muted">{t(`catalog.projects.${proj.id}.desc`)}</p>
              </div>
            </button>
           ))}
        </div>
      </div>
    </div>
  );
}
