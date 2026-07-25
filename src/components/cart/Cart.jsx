import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Trash2, 
  Plus, 
  Minus, 
  ArrowLeft, 
  ShoppingBag,
  Store
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import styles from './Cart.module.css';

export const Cart = () => {
  const { 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    getProductUnitSymbol,
    loggedInUser,
    headerAddress,
    showToast
  } = useStore();

  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + item.product.unit_price * item.quantity, 0);
  const total = subtotal;

  const handleContinue = () => {
    if (!loggedInUser) {
      showToast('Por favor, inicia sesión para continuar con tu compra.', 'info');
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className={`fade-in ${styles.cartPage}`}>
        <div className={styles.emptyCart}>
          <ShoppingBag size={64} className={styles.removeBtn} style={{ color: 'var(--text-light)' }} />
          <h2 className={styles.emptyCartTitle}>Tu carrito está vacío</h2>
          <p className={styles.emptyCartDesc}>
            Parece que aún no has agregado productos a tu bolsa de compras. Explora nuestro catálogo y descubre los productos frescos que tenemos para ti.
          </p>
          <Link to="/" className={styles.shopLink}>
            <ArrowLeft size={18} />
            Volver a la tienda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`fade-in ${styles.cartPage}`}>
      <h1 className={styles.cartTitle}>Bolsa de Compras</h1>

      <div className={styles.cartLayout}>
        {/* Lado Izquierdo: Lista de Productos */}
        <section className={styles.itemsSection}>
          <h2 className={styles.sectionTitle}>Productos Seleccionados</h2>
          {cart.map((item) => {
            const unitSymbol = getProductUnitSymbol(item.product);
            return (
              <div key={item.product.id} className={styles.cartItem}>
                <img 
                  src={item.product.image_url} 
                  alt={item.product.name} 
                  className={styles.itemImage} 
                />

                <div className={styles.itemDetails}>
                  <h3 className={styles.itemName}>{item.product.name}</h3>
                  <p className={styles.itemMeta}>S/ {item.product.unit_price.toFixed(2)} por {unitSymbol}</p>
                  <p className={styles.itemPrice}>S/ {(item.product.unit_price * item.quantity).toFixed(2)}</p>
                </div>

                <div className={styles.itemControls}>
                  <div className={styles.qtyContainer}>
                    <button 
                      className={styles.qtyBtn}
                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                    >
                      <Minus size={12} />
                    </button>
                    <span className={styles.qtyVal}>{item.quantity}</span>
                    <button 
                      className={styles.qtyBtn}
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  <button 
                    className={styles.removeBtn}
                    onClick={() => removeFromCart(item.product.id)}
                    aria-label="Quitar producto"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            );
          })}
        </section>

        {/* Lado Derecho: Resumen de Compra */}
        <aside className={styles.summarySection}>
          <div className={styles.summaryCard}>
            <h2 className={styles.sectionTitle}>Resumen de Orden</h2>
            
            <div className={styles.summaryRow}>
              <span>Subtotal:</span>
              <span>S/ {subtotal.toFixed(2)}</span>
            </div>
            
            <div className={styles.summaryRow}>
              <span>Envío:</span>
              <span>Gratis</span>
            </div>

            <div className={styles.totalRow}>
              <span>Total a pagar:</span>
              <span>S/ {total.toFixed(2)}</span>
            </div>
          </div>

          {/* Caja Resumen de Ubicación de Recojo */}
          <div className={styles.summaryCard}>
            <h2 className={styles.sectionTitle} style={{ borderBottom: 'none', marginBottom: '8px' }}>
              Método de Entrega
            </h2>
            <div style={{ fontSize: '0.88rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', color: 'var(--accent-color)' }}>
                <Store size={18} />
                <span>Recojo en Tienda</span>
              </div>
              {headerAddress ? (
                <p style={{ color: 'var(--text-muted)' }}>{headerAddress}</p>
              ) : (
                <p style={{ color: 'var(--text-muted)' }}>Nuestra sucursal principal</p>
              )}
            </div>
          </div>

          {/* Botón continuar */}
          <button 
            type="button" 
            className={styles.submitBtn} 
            onClick={handleContinue}
          >
            Continuar compra
          </button>
        </aside>
      </div>
    </div>
  );
};
export default Cart;
