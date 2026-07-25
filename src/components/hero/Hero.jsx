import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  ArrowRight, 
  Award, 
  Store
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import styles from './Hero.module.css';

const categoryImageMap = {
  1: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600&auto=format&fit=crop&q=80",
  2: "https://images.unsplash.com/photo-1528750951167-53d215ecc862?w=600&auto=format&fit=crop&q=80",
  3: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80",
  4: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80",
  5: "https://images.unsplash.com/photo-1527960656366-ee2a999e32e6?w=600&auto=format&fit=crop&q=80",
  6: "https://images.unsplash.com/photo-1596387451750-f7bfb51bebdb?w=600&auto=format&fit=crop&q=80",
  7: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=600&auto=format&fit=crop&q=80",
  8: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&auto=format&fit=crop&q=80",
  9: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&auto=format&fit=crop&q=80",
};

const defaultCatImage = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80";

export const Hero = () => {
  const { 
    institutionalInfo, 
    categories, 
    products,
    aboutTitle,
    aboutPhoto,
    aboutHistory
  } = useStore();

  const [activeTab, setActiveTab] = useState('welcome');
  const navigate = useNavigate();

  const mainCategories = categories.filter(c => c.parent_category_id === null);

  const getProductCount = (categoryId) => {
    const familyIds = [
      categoryId,
      ...categories.filter(c => c.parent_category_id === categoryId).map(c => c.id)
    ];
    return products.filter(p => familyIds.includes(p.category_id)).length;
  };

  const handleCtaClick = () => {
    setActiveTab('catalog');
  };

  // Función para parsear negrita **texto** y cursiva *texto* de forma segura en React
  const renderFormattedText = (text) => {
    if (!text) return null;
    const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      } else if (part.startsWith('*') && part.endsWith('*')) {
        return <em key={index}>{part.slice(1, -1)}</em>;
      }
      return part;
    });
  };

  return (
    <section className={styles.heroSection}>
      {/* Barra de Controles Toggles */}
      <div className={styles.controlsBar}>
        <button 
          className={`${styles.controlBtn} ${activeTab === 'welcome' ? styles.controlBtnActive : ''}`}
          onClick={() => setActiveTab('welcome')}
        >
          <Store size={16} />
          Inicio
        </button>
        <button 
          className={`${styles.controlBtn} ${activeTab === 'about' ? styles.controlBtnActive : ''}`}
          onClick={() => setActiveTab('about')}
        >
          <Award size={16} />
          Conóceme
        </button>
        <button 
          className={`${styles.controlBtn} ${activeTab === 'catalog' ? styles.controlBtnActive : ''}`}
          onClick={() => setActiveTab('catalog')}
        >
          <ShoppingBag size={16} />
          Catálogo
        </button>
      </div>

      {/* Renderizado Dinámico del Contenido */}
      <div className="fade-in">
        {/* ESTADO 1: BIENVENIDA */}
        {activeTab === 'welcome' && (
          <div 
            className={styles.welcomeBanner}
            style={{ 
              backgroundImage: `url(${institutionalInfo.welcomeBanner.backgroundImage})` 
            }}
          >
            <div className={styles.welcomeOverlay}></div>
            <div className={`container ${styles.welcomeContent}`}>
              <h1 className={styles.welcomeTitle}>
                {institutionalInfo.welcomeBanner.title}
              </h1>
              <p className={styles.welcomeSubtitle}>
                {institutionalInfo.welcomeBanner.subtitle}
              </p>
              <button className={styles.ctaBtn} onClick={handleCtaClick}>
                {institutionalInfo.welcomeBanner.ctaText}
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* ESTADO 2: CONÓCEME - REDISEÑO EDITORIAL CON FOTO AMPLIA Y TEXTO LIBRE */}
        {activeTab === 'about' && (
          <div className={styles.aboutContainer}>
            <div className={styles.aboutEditorialCard}>
              <h2 className={styles.aboutEditorialTitle}>
                {aboutTitle}
              </h2>
              <p className={styles.aboutTagline} style={{ marginBottom: '24px', display: 'block', textAlign: 'left' }}>
                {institutionalInfo.tagline}
              </p>

              {/* Fotografía de Banner Amplia */}
              {aboutPhoto && (
                <div className={styles.aboutEditorialBanner}>
                  <img 
                    src={aboutPhoto} 
                    alt="Sobre nosotros" 
                    className={styles.aboutEditorialBannerImg} 
                  />
                </div>
              )}

              {/* Bloque de Texto Libre */}
              {aboutHistory && (
                <div className={styles.aboutEditorialTextSection}>
                  <div className={styles.aboutEditorialText}>
                    {renderFormattedText(aboutHistory)}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ESTADO 3: CATÁLOGO */}
        {activeTab === 'catalog' && (
          <div className={styles.catalogSelectionContainer}>
            <h2 className={styles.catalogSelectionTitle}>Nuestras Categorías</h2>
            <p className={styles.catalogSelectionSubtitle}>
              Selecciona una categoría para explorar nuestros productos frescos seleccionados.
            </p>
            <div className={styles.categoryGrid}>
              {mainCategories.map((cat) => {
                const count = getProductCount(cat.id);
                return (
                  <div 
                    key={cat.id} 
                    className={styles.categoryCard}
                    onClick={() => navigate(`/category/${cat.id}`)}
                  >
                    <img 
                      src={categoryImageMap[cat.id] || defaultCatImage} 
                      alt={cat.name} 
                      className={styles.categoryCardImage} 
                    />
                    <div className={styles.categoryCardOverlay}>
                      <h3 className={styles.categoryCardName}>{cat.name}</h3>
                      <span className={styles.categoryCardCount}>{count} productos</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
export default Hero;
