import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Save, 
  X, 
  ShoppingBag, 
  FolderOpen, 
  ListOrdered,
  BookOpen,
  Search,
  RefreshCw,
  Palette
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import styles from './Admin.module.css';

export const AdminDashboard = () => {
  const {
    products,
    categories,
    brands,
    unitTypes,
    statuses,
    orders,
    institutionalInfo,
    themeColors,
    logoUrl,
    headerAddress,
    aboutTitle,
    aboutPhoto,
    aboutHistory,
    setHeaderAddress,
    setAboutTitle,
    setAboutPhoto,
    setAboutHistory,
    updateThemeColors,
    resetThemeColors,
    setLogoUrl,
    extractColorsFromLogo,
    generateHarmonicPalette,
    loggedInUser,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    deleteCategory,
    updateOrderStatus,
    updateInstitutionalInfo,
    getProductCategory,
    getProductBrand,
    getProductUnitSymbol,
    showToast
  } = useStore();

  if (!loggedInUser || loggedInUser.role !== 'admin') {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Acceso Denegado</h2>
        <p style={{ margin: '0 0 32px 0', color: 'var(--text-muted)', maxWidth: '400px' }}>
          Lo sentimos, esta sección es de uso exclusivo para los administradores registrados de la tienda.
        </p>
        <Link to="/login" style={{ display: 'inline-flex', padding: '12px 28px', backgroundColor: 'var(--accent-color)', color: 'var(--card-bg)', borderRadius: '9999px', fontWeight: 'bold' }}>
          Iniciar sesión como Admin
        </Link>
      </div>
    );
  }

  const [activeTab, setActiveTab] = useState('info');

  const [infoName, setInfoName] = useState(institutionalInfo.name);
  const [infoTagline, setInfoTagline] = useState(institutionalInfo.tagline);
  const [infoLogoText, setInfoLogoText] = useState(institutionalInfo.logoText);
  
  const [infoWelcomeTitle, setInfoWelcomeTitle] = useState(institutionalInfo.welcomeBanner.title);
  const [infoWelcomeSubtitle, setInfoWelcomeSubtitle] = useState(institutionalInfo.welcomeBanner.subtitle);
  const [infoWelcomeCta, setInfoWelcomeCta] = useState(institutionalInfo.welcomeBanner.ctaText);
  const [infoWelcomeBg, setInfoWelcomeBg] = useState(institutionalInfo.welcomeBanner.backgroundImage);
  
  const [infoPhone, setInfoPhone] = useState(institutionalInfo.contact.phone);
  const [infoEmail, setInfoEmail] = useState(institutionalInfo.contact.email);
  const [infoHours, setInfoHours] = useState(institutionalInfo.contact.hours);

  const [localLogoUrl, setLocalLogoUrl] = useState(logoUrl);
  const [localHeaderAddress, setLocalHeaderAddress] = useState(headerAddress);

  const [localAboutTitle, setLocalAboutTitle] = useState(aboutTitle);
  const [localAboutPhoto, setLocalAboutPhoto] = useState(aboutPhoto);
  const [localAboutHistory, setLocalAboutHistory] = useState(aboutHistory);

  const [themeBg, setThemeBg] = useState(themeColors.bg);
  const [themeText, setThemeText] = useState(themeColors.text);
  const [themeAccent, setThemeAccent] = useState(themeColors.accent);
  const [themeCard, setThemeCard] = useState(themeColors.card);
  const [themeHeaderBg, setThemeHeaderBg] = useState(themeColors.headerBg || '#FFFFFF');

  const [adminSearchQuery, setAdminSearchQuery] = useState('');

  useEffect(() => {
    setInfoName(institutionalInfo.name);
    setInfoTagline(institutionalInfo.tagline);
    setInfoLogoText(institutionalInfo.logoText);
    setInfoWelcomeTitle(institutionalInfo.welcomeBanner.title);
    setInfoWelcomeSubtitle(institutionalInfo.welcomeBanner.subtitle);
    setInfoWelcomeCta(institutionalInfo.welcomeBanner.ctaText);
    setInfoWelcomeBg(institutionalInfo.welcomeBanner.backgroundImage);
    setInfoPhone(institutionalInfo.contact.phone);
    setInfoEmail(institutionalInfo.contact.email);
    setInfoHours(institutionalInfo.contact.hours);
  }, [institutionalInfo]);

  useEffect(() => {
    setThemeBg(themeColors.bg);
    setThemeText(themeColors.text);
    setThemeAccent(themeColors.accent);
    setThemeCard(themeColors.card);
    setThemeHeaderBg(themeColors.headerBg || '#FFFFFF');
  }, [themeColors]);

  useEffect(() => {
    setLocalLogoUrl(logoUrl);
  }, [logoUrl]);

  useEffect(() => {
    setLocalHeaderAddress(headerAddress);
  }, [headerAddress]);

  useEffect(() => {
    setLocalAboutTitle(aboutTitle);
  }, [aboutTitle]);

  useEffect(() => {
    setLocalAboutPhoto(aboutPhoto);
  }, [aboutPhoto]);

  useEffect(() => {
    setLocalAboutHistory(aboutHistory);
  }, [aboutHistory]);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLocalLogoUrl(reader.result);
        showToast('Imagen de logotipo cargada localmente', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAboutPhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLocalAboutPhoto(reader.result);
        showToast('Imagen de la sección Conóceme cargada localmente', 'success');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInfoSubmit = (e) => {
    e.preventDefault();
    const updatedInfo = {
      ...institutionalInfo,
      name: infoName,
      tagline: infoTagline,
      logoText: infoLogoText,
      history: localAboutHistory,
      aboutTitle: localAboutTitle,
      aboutPhoto: localAboutPhoto,
      objectives: [],
      welcomeBanner: {
        title: infoWelcomeTitle,
        subtitle: infoWelcomeSubtitle,
        ctaText: infoWelcomeCta,
        backgroundImage: infoWelcomeBg
      },
      contact: {
        phone: infoPhone,
        email: infoEmail,
        address: localHeaderAddress,
        hours: infoHours
      }
    };
    updateInstitutionalInfo(updatedInfo);
    setLogoUrl(localLogoUrl);
    setHeaderAddress(localHeaderAddress);
    setAboutTitle(localAboutTitle);
    setAboutPhoto(localAboutPhoto);
    setAboutHistory(localAboutHistory);
  };

  // --- ACCIONES DE CATEGORÍAS ---
  const [newCatName, setNewCatName] = useState('');
  const [newCatParent, setNewCatParent] = useState('');

  const handleCategorySubmit = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    addCategory(newCatName, newCatParent || null);
    setNewCatName('');
    setNewCatParent('');
  };

  const handleCategoryDelete = (catId) => {
    if (confirm("¿Deseas eliminar esta categoría? Los productos asociados se quedarán sin categoría.")) {
      deleteCategory(catId);
    }
  };

  // --- ACCIONES DE PRODUCTOS ---
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodImg, setProdImg] = useState('');
  const [prodCat, setProdCat] = useState('');
  const [prodBrandName, setProdBrandName] = useState('');
  const [prodUnitSymbol, setProdUnitSymbol] = useState('');

  const handleProductSubmit = (e) => {
    e.preventDefault();

    if (!prodName || !prodPrice || !prodCat || !prodBrandName.trim() || !prodUnitSymbol.trim()) {
      showToast("Completa los campos obligatorios.", "error");
      return;
    }

    const productData = {
      name: prodName,
      unit_price: parseFloat(prodPrice),
      description: prodDesc,
      image_url: prodImg || "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80",
      category_id: parseInt(prodCat),
      brand_name: prodBrandName,
      unit_symbol: prodUnitSymbol
    };

    if (editingProductId !== null) {
      updateProduct({
        ...productData,
        id: editingProductId
      });
    } else {
      addProduct(productData);
    }

    resetProductForm();
  };

  const startEditProduct = (product) => {
    setEditingProductId(product.id);
    setProdName(product.name);
    setProdPrice(product.unit_price);
    setProdDesc(product.description || '');
    setProdImg(product.image_url || '');
    setProdCat(product.category_id || '');
    
    const brand = brands.find(b => b.id === product.brand_id);
    setProdBrandName(brand ? brand.name : '');
    
    const unit = unitTypes.find(u => u.id === product.unit_type_id);
    setProdUnitSymbol(unit ? unit.symbol : '');
    
    setShowProductForm(true);
  };

  const handleDeleteProduct = (productId) => {
    if (confirm("¿Deseas eliminar este producto?")) {
      deleteProduct(productId);
    }
  };

  const resetProductForm = () => {
    setEditingProductId(null);
    setProdName('');
    setProdPrice('');
    setProdDesc('');
    setProdImg('');
    setProdCat('');
    setProdBrandName('');
    setProdUnitSymbol('');
    setShowProductForm(false);
  };

  const handleOrderStatusChange = (orderId, newStatusId) => {
    updateOrderStatus(orderId, parseInt(newStatusId));
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(adminSearchQuery.toLowerCase()) ||
    (p.description && p.description.toLowerCase().includes(adminSearchQuery.toLowerCase()))
  );

  return (
    <div className={`fade-in ${styles.adminContainer}`}>
      <h1 className={styles.adminTitle}>Panel de Administración</h1>
      <p className={styles.adminSubtitle}>Gestión interna de marca, apariencia, productos y pedidos</p>

      {/* Tabs */}
      <nav className={styles.tabsContainer}>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'info' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('info')}
        >
          <BookOpen size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Información y Apariencia
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'categories' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('categories')}
        >
          <FolderOpen size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Categorías
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'products' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('products')}
        >
          <ShoppingBag size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Productos
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'orders' ? styles.tabBtnActive : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          <ListOrdered size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
          Pedidos del Sistema
        </button>
      </nav>

      {/* Contenidos de pestaña */}
      <div className={styles.tabContent}>
        
        {/* TABS 1: INFORMACIÓN INSTITUCIONAL Y APARIENCIA */}
        {activeTab === 'info' && (
          <div className="fade-in">
            <h2 className={styles.sectionTitle}>Editar Información y Apariencia de la Empresa</h2>
            
            <form onSubmit={handleInfoSubmit} className={styles.infoForm}>
              {/* Apariencia / Colores */}
              <div className={`${styles.formGroup} ${styles.formColFull}`}>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-color)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                  Apariencia Cromática de la Tienda Personalización en Tiempo Real
                </h3>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Color de Fondo General</label>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <input 
                    type="color" 
                    value={themeBg} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setThemeBg(val);
                      updateThemeColors({ ...themeColors, bg: val });
                    }} 
                    style={{ width: '44px', height: '44px', padding: 0, border: 'none', cursor: 'pointer', borderRadius: '8px' }}
                  />
                  <input 
                    type="text" 
                    className={styles.formInput} 
                    value={themeBg} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setThemeBg(val);
                      if (val.length === 7 && val.startsWith('#')) {
                        updateThemeColors({ ...themeColors, bg: val });
                      }
                    }}
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Color de Texto Principal</label>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <input 
                    type="color" 
                    value={themeText} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setThemeText(val);
                      updateThemeColors({ ...themeColors, text: val });
                    }} 
                    style={{ width: '44px', height: '44px', padding: 0, border: 'none', cursor: 'pointer', borderRadius: '8px' }}
                  />
                  <input 
                    type="text" 
                    className={styles.formInput} 
                    value={themeText} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setThemeText(val);
                      if (val.length === 7 && val.startsWith('#')) {
                        updateThemeColors({ ...themeColors, text: val });
                      }
                    }}
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Color de Acento y Botones</label>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <input 
                    type="color" 
                    value={themeAccent} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setThemeAccent(val);
                      updateThemeColors({ ...themeColors, accent: val });
                    }} 
                    style={{ width: '44px', height: '44px', padding: 0, border: 'none', cursor: 'pointer', borderRadius: '8px' }}
                  />
                  <input 
                    type="text" 
                    className={styles.formInput} 
                    value={themeAccent} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setThemeAccent(val);
                      if (val.length === 7 && val.startsWith('#')) {
                        updateThemeColors({ ...themeColors, accent: val });
                      }
                    }}
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Color de Tarjetas</label>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <input 
                    type="color" 
                    value={themeCard} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setThemeCard(val);
                      updateThemeColors({ ...themeColors, card: val });
                    }} 
                    style={{ width: '44px', height: '44px', padding: 0, border: 'none', cursor: 'pointer', borderRadius: '8px' }}
                  />
                  <input 
                    type="text" 
                    className={styles.formInput} 
                    value={themeCard} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setThemeCard(val);
                      if (val.length === 7 && val.startsWith('#')) {
                        updateThemeColors({ ...themeColors, card: val });
                      }
                    }}
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Color de Fondo del Header</label>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <input 
                    type="color" 
                    value={themeHeaderBg} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setThemeHeaderBg(val);
                      updateThemeColors({ ...themeColors, headerBg: val });
                    }} 
                    style={{ width: '44px', height: '44px', padding: 0, border: 'none', cursor: 'pointer', borderRadius: '8px' }}
                  />
                  <input 
                    type="text" 
                    className={styles.formInput} 
                    value={themeHeaderBg} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setThemeHeaderBg(val);
                      if (val.length === 7 && val.startsWith('#')) {
                        updateThemeColors({ ...themeColors, headerBg: val });
                      }
                    }}
                  />
                </div>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>URL de Imagen del Logotipo</label>
                <input 
                  type="text" 
                  className={styles.formInput} 
                  placeholder="Escribe la URL del logo de la empresa"
                  value={localLogoUrl} 
                  onChange={(e) => setLocalLogoUrl(e.target.value)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Cargar archivo de Logotipo local</label>
                <input 
                  type="file" 
                  accept="image/*" 
                  className={styles.formInput} 
                  onChange={handleLogoUpload}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Dirección física en cabecera</label>
                <input 
                  type="text" 
                  className={styles.formInput} 
                  placeholder="Escribe la dirección exacta que se mostrará arriba"
                  value={localHeaderAddress}
                  onChange={(e) => setLocalHeaderAddress(e.target.value)}
                />
              </div>

              {/* Acciones Cromáticas (Restaura solo colores) */}
              <div className={`${styles.formColFull}`} style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
                <button 
                  type="button" 
                  className={styles.cancelBtn} 
                  onClick={resetThemeColors}
                >
                  Restaurar Tema Predeterminado
                </button>
                <button 
                  type="button" 
                  className={styles.cancelBtn} 
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-color)', borderColor: 'var(--accent-color)' }}
                  onClick={extractColorsFromLogo}
                >
                  <RefreshCw size={14} />
                  Sincronizar colores con logotipo
                </button>
                <button 
                  type="button" 
                  className={styles.cancelBtn} 
                  style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-color)', borderColor: 'var(--accent-color)' }}
                  onClick={generateHarmonicPalette}
                >
                  <Palette size={14} />
                  Generar paleta armónica
                </button>
              </div>

              <div className={`${styles.formGroup} ${styles.formColFull}`}>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-color)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginTop: '16px' }}>
                  Información y Textos de la Empresa
                </h3>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Nombre del Minimarket</label>
                <input 
                  type="text" 
                  className={styles.formInput} 
                  value={infoName}
                  onChange={(e) => setInfoName(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Texto del Logotipo</label>
                <input 
                  type="text" 
                  className={styles.formInput} 
                  value={infoLogoText}
                  onChange={(e) => setInfoLogoText(e.target.value)}
                  required
                />
              </div>

              <div className={`${styles.formGroup} ${styles.formColFull}`}>
                <label className={styles.formLabel}>Lema o Frase Principal</label>
                <input 
                  type="text" 
                  className={styles.formInput} 
                  value={infoTagline}
                  onChange={(e) => setInfoTagline(e.target.value)}
                  required
                />
              </div>

              <div className={`${styles.formGroup} ${styles.formColFull}`}>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-color)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginTop: '16px' }}>
                  Configuración de la Sección Conóceme (Quiénes Somos)
                </h3>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Título de Conóceme</label>
                <input 
                  type="text" 
                  className={styles.formInput} 
                  value={localAboutTitle}
                  onChange={(e) => setLocalAboutTitle(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>URL de Imagen de Conóceme</label>
                <input 
                  type="text" 
                  className={styles.formInput} 
                  value={localAboutPhoto}
                  onChange={(e) => setLocalAboutPhoto(e.target.value)}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Cargar Imagen de Conóceme local</label>
                <input 
                  type="file" 
                  accept="image/*" 
                  className={styles.formInput} 
                  onChange={handleAboutPhotoUpload}
                />
              </div>

              <div className={`${styles.formGroup} ${styles.formColFull}`}>
                <label className={styles.formLabel}>Texto principal de Conóceme (Soporta negrita con ** y cursiva con *)</label>
                <textarea 
                  className={styles.formTextarea} 
                  value={localAboutHistory}
                  onChange={(e) => setLocalAboutHistory(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Configuración del Banner Principal</label>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Título del Banner</label>
                <input 
                  type="text" 
                  className={styles.formInput} 
                  value={infoWelcomeTitle}
                  onChange={(e) => setInfoWelcomeTitle(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Subtítulo del Banner</label>
                <input 
                  type="text" 
                  className={styles.formInput} 
                  value={infoWelcomeSubtitle}
                  onChange={(e) => setInfoWelcomeSubtitle(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Texto del Botón</label>
                <input 
                  type="text" 
                  className={styles.formInput} 
                  value={infoWelcomeCta}
                  onChange={(e) => setInfoWelcomeCta(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>URL de la Imagen de Fondo</label>
                <input 
                  type="text" 
                  className={styles.formInput} 
                  value={infoWelcomeBg}
                  onChange={(e) => setInfoWelcomeBg(e.target.value)}
                  required
                />
              </div>

              <div className={`${styles.formGroup} ${styles.formColFull}`}>
                <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-color)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginTop: '16px' }}>
                  Datos de Contacto
                </h3>
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Teléfono</label>
                <input 
                  type="text" 
                  className={styles.formInput} 
                  value={infoPhone}
                  onChange={(e) => setInfoPhone(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Email de soporte</label>
                <input 
                  type="email" 
                  className={styles.formInput} 
                  value={infoEmail}
                  onChange={(e) => setInfoEmail(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Horario de atención</label>
                <input 
                  type="text" 
                  className={styles.formInput} 
                  value={infoHours}
                  onChange={(e) => setInfoHours(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formColFull}>
                <button type="submit" className={styles.saveBtn}>
                  Guardar Textos Empresa
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TABS 2: CATEGORÍAS */}
        {activeTab === 'categories' && (
          <div className={`fade-in ${styles.categorySplit}`}>
            <div className={styles.addCatCard}>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Agregar Categoría</h3>
              
              <form onSubmit={handleCategorySubmit}>
                <div className={styles.formGroup} style={{ marginBottom: '16px' }}>
                  <label className={styles.formLabel}>Nombre de la Categoría</label>
                  <input 
                    type="text"
                    className={styles.formInput}
                    placeholder="Ejem Congelados o Cuidado Personal"
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                    required
                  />
                </div>

                <div className={styles.formGroup} style={{ marginBottom: '20px' }}>
                  <label className={styles.formLabel}>Categoría Padre</label>
                  <select
                    className={styles.formSelect}
                    value={newCatParent}
                    onChange={(e) => setNewCatParent(e.target.value)}
                  >
                    <option value="">Ninguna</option>
                    {categories.filter(c => c.parent_category_id === null).map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <button type="submit" className={styles.saveBtn} style={{ width: '100%' }}>
                  Crear Categoría
                </button>
              </form>
            </div>

            <div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>Listado de Categorías</h3>
              <div className={styles.tableWrapper}>
                <table className={styles.categoryListTable}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Tipo</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((cat) => {
                      const isSub = cat.parent_category_id !== null;
                      const parent = isSub ? categories.find(c => c.id === cat.parent_category_id) : null;
                      
                      return (
                        <tr key={cat.id}>
                          <td>{cat.id}</td>
                          <td><strong>{cat.name}</strong></td>
                          <td>
                            {isSub ? (
                              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                Subcategoría de: {parent ? parent.name : 'Desconocida'}
                              </span>
                            ) : (
                              <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)', fontWeight: 'bold' }}>
                                Principal
                              </span>
                            )}
                          </td>
                          <td>
                            <button 
                              className={styles.deleteBtn}
                              onClick={() => handleCategoryDelete(cat.id)}
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TABS 3: PRODUCTOS */}
        {activeTab === 'products' && (
          <div className="fade-in">
            <div className={styles.productHeaderRow}>
              <h2 className={styles.sectionTitle} style={{ marginBottom: 0 }}>Gestión de Catálogo de Productos</h2>
              
              <div style={{ position: 'relative', width: '240px', display: 'flex', alignItems: 'center' }}>
                <Search size={16} style={{ position: 'absolute', left: '12px', color: 'var(--text-light)' }} />
                <input 
                  type="text" 
                  className={styles.formInput} 
                  style={{ paddingLeft: '36px', height: '36px', fontSize: '0.82rem' }}
                  placeholder="Buscar producto..." 
                  value={adminSearchQuery}
                  onChange={(e) => setAdminSearchQuery(e.target.value)}
                />
              </div>

              {!showProductForm && (
                <button 
                  className={styles.addProductBtn}
                  onClick={() => setShowProductForm(true)}
                >
                  <Plus size={16} />
                  Nuevo Producto
                </button>
              )}
            </div>

            {/* Formulario */}
            {showProductForm && (
              <div className={styles.productFormCard}>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{editingProductId !== null ? 'Editar Producto ID ' + editingProductId : 'Nuevo Producto'}</span>
                  <button onClick={resetProductForm}><X size={18} /></button>
                </h3>

                <form onSubmit={handleProductSubmit} className={styles.infoForm}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Nombre del Producto *</label>
                    <input 
                      type="text" 
                      className={styles.formInput} 
                      value={prodName}
                      onChange={(e) => setProdName(e.target.value)}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Precio Unitario en Soles *</label>
                    <input 
                      type="number" 
                      step="0.01" 
                      className={styles.formInput} 
                      value={prodPrice}
                      onChange={(e) => setProdPrice(e.target.value)}
                      required
                    />
                  </div>

                  <div className={`${styles.formGroup} ${styles.formColFull}`}>
                    <label className={styles.label}>Descripción del Producto</label>
                    <textarea 
                      className={styles.formTextarea} 
                      value={prodDesc}
                      onChange={(e) => setProdDesc(e.target.value)}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>URL de la Imagen</label>
                    <input 
                      type="text" 
                      className={styles.formInput} 
                      placeholder="Escribe la URL de la imagen"
                      value={prodImg}
                      onChange={(e) => setProdImg(e.target.value)}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Cargar Imagen de Producto local</label>
                    <input 
                      type="file" 
                      accept="image/*" 
                      className={styles.formInput} 
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setProdImg(reader.result);
                            showToast('Imagen cargada localmente', 'success');
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>Categoría *</label>
                    <select 
                      className={styles.formSelect} 
                      value={prodCat}
                      onChange={(e) => setProdCat(e.target.value)}
                      required
                    >
                      <option value="">Selecciona...</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name} {cat.parent_category_id ? 'Subcategoría' : 'Categoría Principal'}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Input Libre Marca con Datalist */}
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Marca *</label>
                    <input 
                      type="text"
                      list="admin-brands-list"
                      className={styles.formInput}
                      placeholder="Escribe o selecciona una marca"
                      value={prodBrandName}
                      onChange={(e) => setProdBrandName(e.target.value)}
                      required
                    />
                    <datalist id="admin-brands-list">
                      {brands.map(b => (
                        <option key={b.id} value={b.name} />
                      ))}
                    </datalist>
                  </div>

                  {/* Input Libre Unidad de Medida con Datalist */}
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Unidad de Medida *</label>
                    <input 
                      type="text"
                      list="admin-units-list"
                      className={styles.formInput}
                      placeholder="Escribe o selecciona una unidad"
                      value={prodUnitSymbol}
                      onChange={(e) => setProdUnitSymbol(e.target.value)}
                      required
                    />
                    <datalist id="admin-units-list">
                      {unitTypes.map(u => (
                        <option key={u.id} value={u.symbol} />
                      ))}
                    </datalist>
                  </div>

                  <div className={`${styles.formColFull} ${styles.formActions}`}>
                    <button type="submit" className={styles.saveBtn} style={{ marginTop: 0 }}>
                      Guardar Producto
                    </button>
                    <button type="button" className={styles.cancelBtn} onClick={resetProductForm}>
                      Cancelar
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Listado */}
            <div className={styles.tableWrapper}>
              <table className={styles.productTable}>
                <thead>
                  <tr>
                    <th>Foto</th>
                    <th>Nombre</th>
                    <th>Categoría</th>
                    <th>Marca</th>
                    <th>Precio</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.map((product) => {
                    const cat = getProductCategory(product);
                    const brand = getProductBrand(product);
                    const unit = getProductUnitSymbol(product);
                    
                    return (
                      <tr key={product.id}>
                        <td>
                          <img src={product.image_url} alt={product.name} className={styles.productThumb} />
                        </td>
                        <td>
                          <strong>{product.name}</strong>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-light)', marginTop: '2px', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {product.description || 'Sin descripción'}
                          </div>
                        </td>
                        <td>{cat ? cat.name : <span style={{ color: 'var(--danger)', fontSize: '0.8rem' }}>Sin categoría</span>}</td>
                        <td>{brand ? brand.name : 'Genérica'}</td>
                        <td><strong>S/ {product.unit_price.toFixed(2)}</strong> <span style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>/ {unit}</span></td>
                        <td>
                          <div className={styles.actionsCol}>
                            <button className={styles.editBtn} onClick={() => startEditProduct(product)}>
                              <Edit2 size={16} />
                            </button>
                            <button className={styles.deleteBtn} onClick={() => handleDeleteProduct(product.id)}>
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TABS 4: PEDIDOS */}
        {activeTab === 'orders' && (
          <div className="fade-in">
            <h2 className={styles.sectionTitle}>Seguimiento y Cambio de Estado de Órdenes</h2>
            
            {orders.length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '24px 0' }}>
                No hay pedidos en el sistema actualmente. Ve a la tienda, compra algo y vuelve aquí para gestionar su estado.
              </p>
            ) : (
              <div className={styles.tableWrapper}>
                <table className={styles.adminOrdersTable}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Fecha</th>
                      <th>Cliente</th>
                      <th>Sucursal o Dirección</th>
                      <th>Total</th>
                      <th>Estado Actual</th>
                      <th>Cambiar Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id}>
                        <td><strong>{order.id}</strong></td>
                        <td>{new Date(order.created_at).toLocaleDateString()}</td>
                        <td>
                          <div>{order.shipping_details.recipient_name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{order.shipping_details.recipient_email}</div>
                        </td>
                        <td>
                          <div style={{ maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={order.shipping_details.address}>
                            {order.shipping_details.address}
                          </div>
                        </td>
                        <td><strong>S/ {order.total.toFixed(2)}</strong></td>
                        <td>
                          <span style={{ 
                            fontSize: '0.75rem', 
                            padding: '4px 8px', 
                            borderRadius: '4px',
                            fontWeight: 'bold',
                            backgroundColor: 
                              order.status_id === 1 ? '#FEF3C7' :
                              order.status_id === 2 ? '#E0F2FE' : '#EBF0EC',
                            color: 
                              order.status_id === 1 ? '#D97706' :
                              order.status_id === 2 ? '#0284C7' : '#587A5B'
                          }}>
                            {statuses.find(s => s.id === order.status_id)?.name}
                          </span>
                        </td>
                        <td>
                          <select 
                            className={styles.statusSelect}
                            value={order.status_id}
                            onChange={(e) => handleOrderStatusChange(order.id, e.target.value)}
                          >
                            {statuses.map(s => (
                              <option key={s.id} value={s.id}>{s.name}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
export default AdminDashboard;
