import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import FilterPanel from '../components/catalog/FilterPanel';
import ProductGrid from '../components/catalog/ProductGrid';
import styles from '../components/catalog/Catalog.module.css';

export const CategoryPage = () => {
  const { id } = useParams();
  const { products, categories, brands, unitTypes, searchQuery } = useStore();

  const categoryIdNum = parseInt(id);
  const activeCategory = categories.find(c => c.id === categoryIdNum);

  // Obtener IDs de la categoría activa y de todas sus subcategorías
  const getCategoryFamilyIds = (catId) => {
    const children = categories.filter(c => c.parent_category_id === catId).map(c => c.id);
    return [catId, ...children];
  };

  const familyIds = getCategoryFamilyIds(categoryIdNum);
  
  // Productos que pertenecen a esta categoría o subcategorías
  const categoryProducts = products.filter(p => familyIds.includes(p.category_id));

  // Generar filtros dinámicos basados estrictamente en los productos de esta categoría
  const availableBrandIds = [...new Set(categoryProducts.map(p => p.brand_id))];
  const activeBrands = brands.filter(b => availableBrandIds.includes(b.id));

  const availableUnitIds = [...new Set(categoryProducts.map(p => p.unit_type_id))];
  const activeUnitTypes = unitTypes.filter(u => availableUnitIds.includes(u.id));

  // Calcular el precio más alto de esta categoría para el rango del slider
  const highestPrice = categoryProducts.length > 0
    ? Math.max(...categoryProducts.map(p => p.unit_price))
    : 100;

  // Estados de Filtros locales
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedUnitTypes, setSelectedUnitTypes] = useState([]);
  const [maxPrice, setMaxPrice] = useState(highestPrice);

  // Resetear filtros cuando se cambia de categoría
  useEffect(() => {
    setSelectedBrands([]);
    setSelectedUnitTypes([]);
    setMaxPrice(highestPrice);
  }, [id, highestPrice]);

  // Aplicar filtros e búsqueda
  const filteredProducts = categoryProducts.filter((product) => {
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (product.unit_price > maxPrice) {
      return false;
    }
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand_id)) {
      return false;
    }
    if (selectedUnitTypes.length > 0 && !selectedUnitTypes.includes(product.unit_type_id)) {
      return false;
    }
    return true;
  });

  if (!activeCategory) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2>Categoría no encontrada</h2>
        <p style={{ margin: '16px 0 24px 0', color: 'var(--text-muted)' }}>
          La categoría que estás intentando buscar no existe en nuestro catálogo.
        </p>
        <Link to="/" className={styles.shopBtn}>
          Volver al Inicio
        </Link>
      </div>
    );
  }

  // Resolver migas de pan
  const isSubCategory = activeCategory.parent_category_id !== null;
  const parentCategory = isSubCategory 
    ? categories.find(c => c.id === activeCategory.parent_category_id)
    : null;

  return (
    <div className="container fade-in" style={{ paddingBottom: '80px' }}>
      
      {/* Breadcrumbs */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--text-light)', margin: '24px 0 32px 0', flexWrap: 'wrap' }}>
        <Link to="/" style={{ color: 'var(--text-muted)' }}>Inicio</Link>
        <ChevronRight size={12} />
        
        {isSubCategory && parentCategory && (
          <>
            <Link to={`/category/${parentCategory.id}`} style={{ color: 'var(--text-muted)' }}>
              {parentCategory.name}
            </Link>
            <ChevronRight size={12} />
          </>
        )}
        
        <span style={{ fontWeight: 600, color: 'var(--text-color)' }}>
          {activeCategory.name}
        </span>
      </nav>

      {/* Título de la Categoría */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', color: 'var(--text-color)' }}>
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>{activeCategory.name}</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '2px' }}>
            Explora {categoryProducts.length} productos en esta sección
          </p>
        </div>
      </div>

      {/* Contenedor Grid Catálogo */}
      <div className={styles.catalogContainer}>
        {/* Panel lateral de filtros dinámicos */}
        <FilterPanel 
          selectedBrands={selectedBrands}
          setSelectedBrands={setSelectedBrands}
          selectedUnitTypes={selectedUnitTypes}
          setSelectedUnitTypes={setSelectedUnitTypes}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          highestPrice={highestPrice}
          brands={activeBrands}
          unitTypes={activeUnitTypes}
        />

        {/* Resultados */}
        <div className={styles.gridContainer}>
          <div className={styles.resultsHeader}>
            <span className={styles.resultsCount}>
              Mostrando {filteredProducts.length} de {categoryProducts.length} productos
            </span>
          </div>

          <ProductGrid products={filteredProducts} />
        </div>
      </div>
    </div>
  );
};
export default CategoryPage;
