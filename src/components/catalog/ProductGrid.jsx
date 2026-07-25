import React from 'react';
import { HelpCircle } from 'lucide-react';
import ProductCard from './ProductCard';
import styles from './Catalog.module.css';

export const ProductGrid = ({ products }) => {
  if (products.length === 0) {
    return (
      <div className={styles.emptyState}>
        <HelpCircle size={48} className={styles.emptyStateIcon} />
        <h3 className={styles.emptyStateTitle}>No se encontraron productos</h3>
        <p>Intenta cambiar los filtros seleccionados o la frase de búsqueda.</p>
      </div>
    );
  }

  return (
    <div className={styles.productGrid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
export default ProductGrid;
