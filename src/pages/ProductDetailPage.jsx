import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Plus, Minus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import styles from './ProductDetail.module.css';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { 
    products, 
    addToCart, 
    getProductCategory, 
    getProductBrand, 
    getProductUnitSymbol,
    institutionalInfo
  } = useStore();

  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2>Producto no encontrado</h2>
        <p style={{ margin: '16px 0 24px 0', color: 'var(--text-muted)' }}>
          El producto que buscas no existe o fue retirado del catálogo.
        </p>
        <button className={styles.qtyBtn} style={{ margin: '0 auto' }} onClick={() => navigate('/')}>
          Volver al Inicio
        </button>
      </div>
    );
  }

  const category = getProductCategory(product);
  const brand = getProductBrand(product);
  const unitSymbol = getProductUnitSymbol(product);

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  // Limpiar el teléfono de caracteres no numéricos para la URL de WhatsApp
  const cleanPhone = institutionalInfo.contact.phone.replace(/[^0-9]/g, '');
  const message = `Hola, quisiera saber el precio mayorista de ${product.name} por una cantidad a comprar de ${quantity}`;
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

  return (
    <div className={`fade-in ${styles.container}`}>
      {/* Botón de retroceso */}
      <button onClick={() => navigate(-1)} className={styles.backBtn}>
        <ArrowLeft size={16} />
        Volver
      </button>

      <div className={styles.layout}>
        {/* Lado Izquierdo: Imagen del Producto */}
        <div className={styles.imageSection}>
          <img 
            src={product.image_url} 
            alt={product.name} 
            className={styles.productImage} 
          />
        </div>

        {/* Lado Derecho: Detalles */}
        <div className={styles.infoSection}>
          <div className={styles.metaRow}>
            {category && (
              <span className={styles.categoryTag}>{category.name}</span>
            )}
            {brand && (
              <span className={styles.brandName}>{brand.name}</span>
            )}
          </div>

          <h1 className={styles.name}>{product.name}</h1>

          <div className={styles.priceWrapper}>
            <span className={styles.price}>
              S/ {product.unit_price.toFixed(2)}
            </span>
            <span className={styles.unitSymbol}>
              x {unitSymbol}
            </span>
          </div>

          <h4 className={styles.descriptionTitle}>Detalles del Producto</h4>
          <p className={styles.description}>
            {product.description || 'Este producto no cuenta con una descripción detallada en este momento. Garantizamos su frescura y entrega en excelentes condiciones.'}
          </p>

          {/* Ajuste de cantidad local */}
          <div className={styles.quantitySection}>
            <span className={styles.quantityLabel}>Cantidad</span>
            <div className={styles.quantitySelector}>
              <button 
                type="button"
                className={styles.qtyBtn} 
                onClick={handleDecrease}
                disabled={quantity <= 1}
                aria-label="Restar una unidad"
              >
                <Minus size={14} />
              </button>
              <span className={styles.qtyValue}>{quantity}</span>
              <button 
                type="button"
                className={styles.qtyBtn} 
                onClick={handleIncrease}
                aria-label="Sumar una unidad"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Botones de acción */}
          <div className={styles.actionsRow}>
            {/* Agregar al Carrito */}
            <button 
              className={styles.addToCartBtn}
              onClick={handleAddToCart}
            >
              <ShoppingCart size={18} />
              Agregar al carrito
            </button>

            {/* Enlace WhatsApp Mayorista */}
            <a 
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappBtn}
            >
              {/* Icono de WhatsApp SVG */}
              <svg 
                viewBox="0 0 24 24" 
                width="20" 
                height="20" 
                fill="currentColor"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Contactar para precio mayorista
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductDetailPage;
