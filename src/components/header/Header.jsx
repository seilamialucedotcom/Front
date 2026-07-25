import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Menu, 
  Search, 
  User, 
  ShoppingCart, 
  ChevronDown, 
  X, 
  ShoppingBag, 
  MapPin,
  ChevronRight
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import styles from './Header.module.css';

export const Header = () => {
  const {
    categories,
    cart,
    loggedInUser,
    logout,
    searchQuery,
    setSearchQuery,
    institutionalInfo,
    logoUrl,
    headerAddress
  } = useStore();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [openSubCat, setOpenSubCat] = useState(null);
  
  const navigate = useNavigate();
  const location = useLocation();

  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Filtrar categorías principales que no tienen parent_category_id
  const mainCategories = categories.filter(c => c.parent_category_id === null);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (location.pathname !== '/' && !location.pathname.startsWith('/category/')) {
      navigate('/');
    }
  };

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const handleCategoryClick = (catId) => {
    if (openSubCat === catId) {
      setOpenSubCat(null);
    } else {
      setOpenSubCat(catId);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Obtener subcategorías para una categoría principal
  const getSubCategories = (parentId) => {
    return categories.filter(c => c.parent_category_id === parentId);
  };

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          {/* Sección Izquierda: Hamburger + Logo y Texto simultáneos */}
          <div className={styles.leftSection}>
            <button 
              className={styles.hamburgerBtn} 
              onClick={toggleDrawer}
              aria-label="Abrir menú de categorías"
            >
              <Menu size={22} />
            </button>
            
            <Link to="/" className={styles.logo} onClick={() => setSearchQuery('')} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {logoUrl ? (
                <img 
                  src={logoUrl} 
                  alt={institutionalInfo.name} 
                  style={{ maxHeight: '38px', maxWidth: '90px', objectFit: 'contain' }} 
                />
              ) : (
                <span className={styles.logoIcon}>
                  <ShoppingBag size={24} strokeWidth={2.5} />
                </span>
              )}
              <span style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.5px' }}>
                {institutionalInfo.logoText || "Minimarket"}
              </span>
            </Link>
          </div>

          {/* Sección Central: Barra de búsqueda */}
          <div className={styles.searchBarContainer}>
            <Search className={styles.searchIcon} size={18} />
            <input
              type="text"
              placeholder="Buscador..."
              className={styles.searchInput}
              value={searchQuery}
              onChange={handleSearchChange}
            />
          </div>

          {/* Sección Derecha: Ubicación editable, Autenticación y Carrito */}
          <div className={styles.rightSection}>
            {headerAddress && (
              <div className={styles.branchSelector} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <MapPin size={16} className={styles.logoIcon} />
                <span style={{ maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={headerAddress}>
                  {headerAddress}
                </span>
              </div>
            )}

            {/* Accesos directos condicionales de navegación */}
            <div className={styles.navLinks}>
              {loggedInUser && loggedInUser.role === 'client' && (
                <Link 
                  to="/orders" 
                  className={`${styles.navBtn} ${location.pathname === '/orders' ? styles.navBtnActive : ''}`}
                >
                  <User size={18} />
                  <span>Mis pedidos</span>
                </Link>
              )}
            </div>

            {/* Flujo de Autenticación de Sesión */}
            <div className={styles.sessionContainer}>
              {loggedInUser ? (
                <>
                  {loggedInUser.role === 'admin' ? (
                    <Link to="/admin" className={`${styles.adminLink} ${location.pathname === '/admin' ? styles.adminLinkActive : ''}`}>
                      Panel Admin
                    </Link>
                  ) : (
                    <span className={styles.userInfo}>
                      Hola, {loggedInUser.first_name}
                    </span>
                  )}
                  <button onClick={handleLogout} className={styles.logoutBtn}>
                    Salir
                  </button>
                </>
              ) : (
                <Link to="/login" className={styles.loginLink}>
                  Ingresar
                </Link>
              )}
            </div>

            {/* Carrito de Compras */}
            {(!loggedInUser || loggedInUser.role !== 'admin') && (
              <Link 
                to="/cart" 
                className={`${styles.cartBtn} ${location.pathname === '/cart' ? styles.cartBtnActive : ''}`}
                aria-label="Ver carrito"
              >
                <ShoppingCart size={20} />
                {cartItemsCount > 0 && (
                  <span className={styles.badge}>{cartItemsCount}</span>
                )}
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Menú Lateral */}
      <div 
        className={`${styles.drawerOverlay} ${isDrawerOpen ? styles.drawerOverlayActive : ''}`}
        onClick={toggleDrawer}
      />
      
      <div className={`${styles.drawer} ${isDrawerOpen ? styles.drawerActive : ''}`}>
        <div className={styles.drawerHeader}>
          <h2 className={styles.drawerTitle}>Categorías</h2>
          <button className={styles.closeBtn} onClick={toggleDrawer}>
            <X size={20} />
          </button>
        </div>

        <div className={styles.drawerContent}>
          <ul className={styles.categoryList}>
            {mainCategories.map((cat) => {
              const subCats = getSubCategories(cat.id);
              const hasSubs = subCats.length > 0;

              return (
                <li key={cat.id} className={styles.categoryItem}>
                  {hasSubs ? (
                    <>
                      <button 
                        className={styles.mainCatBtn}
                        onClick={() => handleCategoryClick(cat.id)}
                      >
                        {cat.name}
                        <ChevronDown 
                          size={16} 
                          style={{ 
                            transform: openSubCat === cat.id ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s'
                          }} 
                        />
                      </button>
                      
                      {openSubCat === cat.id && (
                        <div className={styles.subCategoryList}>
                          <Link 
                            to={`/category/${cat.id}`} 
                            className={styles.viewAllLink}
                            onClick={toggleDrawer}
                          >
                            Ver todo {cat.name}
                          </Link>
                          {subCats.map((sub) => (
                            <Link
                              key={sub.id}
                              to={`/category/${sub.id}`}
                              className={styles.subCatLink}
                              onClick={toggleDrawer}
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={`/category/${cat.id}`}
                      className={styles.mainCatBtn}
                      onClick={toggleDrawer}
                    >
                      {cat.name}
                      <ChevronRight size={16} />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
};
export default Header;
