import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ChevronDown, 
  ChevronUp, 
  Package, 
  Calendar, 
  Clock
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import styles from './Orders.module.css';

export const OrderHistory = () => {
  const { orders, statuses, loggedInUser } = useStore();
  const [expandedOrders, setExpandedOrders] = useState({});

  const toggleExpand = (orderId) => {
    setExpandedOrders(prev => ({
      ...prev,
      [orderId]: !prev[orderId]
    }));
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('es-PE', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusName = (statusId) => {
    const status = statuses.find(s => s.id === statusId);
    return status ? status.name : 'Desconocido';
  };

  const getProgressPercentage = (statusId) => {
    switch (statusId) {
      case 1: return 0;
      case 2: return 50;
      case 3: return 100;
      default: return 0;
    }
  };

  // Filtrado estricto por la sesión del cliente activo
  const customerOrders = orders.filter(order => order.user_id === loggedInUser?.id);

  if (customerOrders.length === 0) {
    return (
      <div className={`fade-in ${styles.ordersPage}`}>
        <h1 className={styles.ordersTitle}>Mis Pedidos</h1>
        <p className={styles.ordersSubtitle}>Historial de tus compras realizadas</p>
        
        <div className={styles.emptyOrders}>
          <Package size={64} className={styles.emptyIcon} style={{ color: 'var(--text-light)' }} />
          <h2 className={styles.emptyTitle}>Aún no tienes pedidos</h2>
          <p className={styles.emptyDesc}>
            Cuando realices una compra, podrás realizar el seguimiento de tu pedido y revisar el historial completo en esta sección.
          </p>
          <Link to="/" className={styles.shopBtn}>
            Ir a comprar
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`fade-in ${styles.ordersPage}`}>
      <h1 className={styles.ordersTitle}>Mis Pedidos</h1>
      <p className={styles.ordersSubtitle}>Realiza el seguimiento de tus órdenes en tiempo real</p>

      <div className={styles.ordersList}>
        {customerOrders.map((order) => {
          const isExpanded = !!expandedOrders[order.id];
          const progressWidth = getProgressPercentage(order.status_id);

          return (
            <div key={order.id} className={styles.orderCard}>
              {/* Encabezado de la Orden */}
              <div className={styles.orderHeader}>
                <div className={styles.orderIdSection}>
                  <span className={styles.orderId}>{order.id}</span>
                  <span className={styles.orderDate}>
                    <Calendar size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                    {formatDate(order.created_at)}
                  </span>
                </div>
                
                <span className={`${styles.badge} ${styles[`status_${order.status_id}`]}`}>
                  <Clock size={12} />
                  {getStatusName(order.status_id)}
                </span>
              </div>

              {/* Detalles de entrega */}
              <div className={styles.shippingSummary}>
                <div>
                  <div className={styles.shippingInfoTitle}>Destinatario</div>
                  <div className={styles.shippingInfoContent}>{order.shipping_details.recipient_name}</div>
                </div>
                <div>
                  <div className={styles.shippingInfoTitle}>Método de entrega</div>
                  <div className={styles.shippingInfoContent}>{order.shipping_details.shipping_method}</div>
                </div>
                <div>
                  <div className={styles.shippingInfoTitle}>Dirección</div>
                  <div className={styles.shippingInfoContent}>{order.shipping_details.address}</div>
                </div>
                <div>
                  <div className={styles.shippingInfoTitle}>Pago</div>
                  <div className={styles.shippingInfoContent}>{order.shipping_details.payment_method}</div>
                </div>
              </div>

              {/* Barra de progreso interactiva */}
              <div className={styles.progressBarContainer}>
                <div className={styles.progressBar}></div>
                <div 
                  className={styles.progressBarActive}
                  style={{ width: `${progressWidth}%` }}
                ></div>
                
                <div className={styles.progressSteps}>
                  {statuses.map((step) => {
                    const isActive = order.status_id === step.id;
                    const isCompleted = order.status_id > step.id;
                    
                    return (
                      <div key={step.id} className={styles.progressStep}>
                        <div className={`
                          ${styles.stepDot} 
                          ${isActive ? styles.stepDotActive : ''} 
                          ${isCompleted ? styles.stepDotCompleted : ''}
                        `}></div>
                        <span className={`
                          ${styles.stepLabel} 
                          ${isActive ? styles.stepLabelActive : ''} 
                          ${isCompleted ? styles.stepLabelCompleted : ''}
                        `}>
                          {step.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Botón Acordeón */}
              <button 
                className={styles.accordionBtn}
                onClick={() => toggleExpand(order.id)}
              >
                {isExpanded ? (
                  <>
                    Ocultar detalle de productos
                    <ChevronUp size={16} />
                  </>
                ) : (
                  <>
                    Ver detalle de productos - {order.items.reduce((acc, item) => acc + item.quantity, 0)} artículos
                    <ChevronDown size={16} />
                  </>
                )}
              </button>

              {/* Contenido Acordeón */}
              {isExpanded && (
                <div className={`fade-in ${styles.accordionContent}`}>
                  <div className={styles.itemList}>
                    {order.items.map((item) => (
                      <div key={item.id} className={styles.orderItemRow}>
                        <div className={styles.itemMainInfo}>
                          <img 
                            src={item.product.image_url} 
                            alt={item.product.name} 
                            className={styles.itemThumb} 
                          />
                          <div>
                            <div className={styles.itemTitle}>{item.product.name}</div>
                            <div className={styles.itemQuantity}>
                              {item.quantity} {item.quantity === 1 ? 'unidad' : 'unidades'} x S/ {item.unit_price.toFixed(2)}
                            </div>
                          </div>
                        </div>
                        <div className={styles.itemPriceSummary}>
                          S/ {(item.unit_price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className={styles.orderTotalRow}>
                    <span className={styles.totalLabel}>Total del Pedido:</span>
                    <span className={styles.totalValue}>S/ {order.total.toFixed(2)}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default OrderHistory;
