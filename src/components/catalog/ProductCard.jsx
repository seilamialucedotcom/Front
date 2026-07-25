import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import styles from './Catalog.module.css';

export const ProductCard = ({ product }) => {
  const { 
    cart, 
    addToCart, 
    updateCartQuantity, 
    getProductCategory, 
    getProductBrand, 
    getProductUnitSymbol 
  } = useStore();

  const brand = getProductBrand(product);
  const category = getProductCategory(product);
  const unitSymbol = getProductUnitSymbol(product);

  // Buscar si el producto ya está en el carrito
  const cartItem = cart.find(item => item.product.id === product.id);
  const quantityInCart = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    addToCart(product, 1);
  };

  const handleIncrease = () => {
    updateCartQuantity(product.id, quantityInCart + 1);
  };

  const handleDecrease = () => {
    updateCartQuantity(product.id, quantityInCart - 1);
  };

  return (
    <div className={styles.productCard}>
      {/* Clic en imagen abre vista detalle */}
      <Link to={`/product/${product.id}`} className={styles.imageWrapper}>
        <img 
          src={product.image_url} 
          alt={product.name} 
          className={styles.productImage} 
          loading="lazy"
        />
      </Link>

      {category && (
        <span className={styles.categoryTag}>
          {category.name}
        </span>
      )}

      {brand && (
        <span className={styles.brandName}>
          {brand.name}
        </span>
      )}

      {/* Clic en nombre abre vista detalle */}
      <h3 className={styles.productName} title={product.name}>
        <Link to={`/product/${product.id}`} style={{ color: 'inherit' }}>
          {product.name}
        </Link>
      </h3>

      <p className={styles.description} title={product.description}>
        {product.description}
      </p>

      <div className={styles.footerRow}>
        <div className={styles.priceWrapper}>
          <span className={styles.price}>
            S/ {product.unit_price.toFixed(2)}
          </span>
          <span className={styles.unitSymbol}>
            x {unitSymbol}
          </span>
        </div>

        {quantityInCart > 0 ? (
          <div className={styles.quantityControls}>
            <button 
              className={styles.qtyBtn} 
              onClick={handleDecrease}
              aria-label="Disminuir cantidad"
            >
              <Minus size={14} strokeWidth={3} />
            </button>
            <span className={styles.qtyValue}>{quantityInCart}</span>
            <button 
              className={styles.qtyBtn} 
              onClick={handleIncrease}
              aria-label="Aumentar cantidad"
            >
              <Plus size={14} strokeWidth={3} />
            </button>
          </div>
        ) : (
          <button 
            className={styles.addBtn} 
            onClick={handleAdd}
            aria-label="Agregar al carrito"
          >
            <Plus size={18} strokeWidth={2.5} />
          </button>
        )}
      </div>
    </div>
  );
};
export default ProductCard;
