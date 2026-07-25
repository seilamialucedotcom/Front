import React from 'react';
import Hero from '../components/hero/Hero';
import ProductGrid from '../components/catalog/ProductGrid';
import { useStore } from '../context/StoreContext';

export const Home = () => {
  const { products, searchQuery } = useStore();

  // Filtrar productos según búsqueda global
  const filteredProducts = products.filter(p => {
    if (!searchQuery) return true;
    return (
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  return (
    <div className="fade-in">
      {/* Hero dinámico en Home */}
      <Hero />

      {/* Grid de Productos en la sección inferior */}
      <main className="container" style={{ paddingBottom: '60px' }}>
        {searchQuery ? (
          <div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>
              Resultados de búsqueda
            </h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
              Buscando: "{searchQuery}" ({filteredProducts.length} encontrados)
            </p>
            <ProductGrid products={filteredProducts} />
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              <div>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>
                  Destacados del Día
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
                  Una selección fresca de nuestros mejores productores locales.
                </p>
              </div>
            </div>
            
            {/* Mostrar primeros 8 productos como destacados */}
            <ProductGrid products={products.slice(0, 8)} />
          </div>
        )}
      </main>
    </div>
  );
};
export default Home;
