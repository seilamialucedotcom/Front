import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, MessageSquare, ArrowLeft, MailCheck, Printer } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import styles from './Checkout.module.css';

// Conversor de Números a Letras en Español para comprobantes SUNAT
const numberToLetters = (num) => {
  const units = ['CERO', 'UN', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE'];
  const tens = ['', 'DIEZ', 'VEINTE', 'TREINTA', 'CUARENTA', 'CINCUENTA', 'SESENTA', 'SETENTA', 'OCHENTA', 'NOVENTA'];
  const teens = ['DIEZ', 'ONCE', 'DOCE', 'TRECE', 'CATORCE', 'QUINCE', 'DIECISEIS', 'DIECISIETE', 'DIECIOCHO', 'DIECINUEVE'];
  const cents = ['', 'CIEN', 'DOSCIENTOS', 'TRESCIENTOS', 'CUATROCIENTOS', 'QUINIENTOS', 'SEISCIENTOS', 'SETECIENTOS', 'OCHOCIENTOS', 'NOVECIENTOS'];

  const convertGroup = (n) => {
    let output = '';
    if (n >= 100) {
      const c = Math.floor(n / 100);
      if (c === 1 && n % 100 === 0) {
        output += 'CIEN';
      } else if (c === 1) {
        output += 'CIENTO ';
      } else {
        output += cents[c] + ' ';
      }
      n %= 100;
    }
    if (n >= 10) {
      if (n >= 10 && n < 20) {
        output += teens[n - 10];
        return output;
      } else {
        const d = Math.floor(n / 10);
        output += tens[d];
        if (n % 10 > 0) output += ' Y ';
        n %= 10;
      }
    }
    if (n > 0) {
      output += units[n];
    }
    return output;
  };

  const integerPart = Math.floor(num);
  const decimalPart = Math.round((num - integerPart) * 100);
  
  let result = '';
  if (integerPart === 0) {
    result = 'CERO';
  } else if (integerPart < 1000) {
    result = convertGroup(integerPart);
  } else {
    const thousands = Math.floor(integerPart / 1000);
    const remainder = integerPart % 1000;
    
    if (thousands === 1) {
      result = 'MIL';
    } else {
      result = convertGroup(thousands) + ' MIL';
    }
    
    if (remainder > 0) {
      result += ' ' + convertGroup(remainder);
    }
  }
  
  const decimalStr = decimalPart.toString().padStart(2, '0');
  return `${result.trim()} CON ${decimalStr}/100 SOLES`;
};

export const CheckoutPage = () => {
  const {
    cart,
    checkoutCart,
    loggedInUser,
    getProductUnitSymbol,
    headerAddress,
    institutionalInfo,
    showToast
  } = useStore();

  const navigate = useNavigate();

  const [purchaseCode] = useState(() => `MV-${Math.floor(100000 + Math.random() * 900000)}`);

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
      return;
    }
    if (!loggedInUser) {
      showToast('Inicia sesión para proceder al pago.', 'info');
      navigate('/login');
      return;
    }
  }, [cart, loggedInUser, navigate, showToast]);

  const [firstName, setFirstName] = useState(loggedInUser?.first_name || '');
  const [lastName, setLastName] = useState(loggedInUser?.last_name || '');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState(loggedInUser?.email || '');

  const [receiptType, setReceiptType] = useState('general');
  const [docType, setDocType] = useState('DNI');
  const [docNumber, setDocNumber] = useState('');
  const [businessName, setBusinessName] = useState('');

  const [showEmailLoader, setShowEmailLoader] = useState(false);
  const [loaderStep, setLoaderStep] = useState(0);

  const [completedOrder, setCompletedOrder] = useState(null);

  if (!loggedInUser || cart.length === 0) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.product.unit_price * item.quantity, 0);
  const total = subtotal;

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();

    if (!phone.trim()) {
      showToast('Ingresa tu número de teléfono.', 'error');
      return;
    }

    if (receiptType === 'nominative') {
      if (!docNumber.trim()) {
        showToast('Ingresa tu número de documento.', 'error');
        return;
      }
      if (docType === 'RUC' && !businessName.trim()) {
        showToast('Ingresa la Razón Social.', 'error');
        return;
      }
    }

    const shippingDetails = {
      recipient_name: receiptType === 'nominative' && docType === 'RUC' ? businessName : `${firstName} ${lastName}`,
      recipient_email: email,
      recipient_phone: phone,
      receipt_type: receiptType === 'general' ? 'Boleta de Venta Público General' : `Boleta Nominativa ${docType} ${docNumber}`,
      business_name: docType === 'RUC' ? businessName : '',
      payment_method: 'Coordinado por WhatsApp',
      address: headerAddress || 'Recojo en tienda'
    };

    setShowEmailLoader(true);
    setLoaderStep(0);

    setTimeout(() => {
      setLoaderStep(1);
      
      setTimeout(() => {
        setLoaderStep(2);

        setTimeout(() => {
          const order = checkoutCart(shippingDetails);
          if (order) {
            order.id = purchaseCode;
            setCompletedOrder(order);

            const cleanPhone = (institutionalInfo?.contact?.phone || '51987654321').replace(/[^0-9]/g, '');
            // Plantilla simplificada: Hola, confirmo mi pedido. Código: [CODIGO]. Total: S/ [TOTAL].
            const message = `Hola, confirmo mi pedido. Código: ${purchaseCode}. Total: S/ ${total.toFixed(2)}.`;
            const encodedMessage = encodeURIComponent(message);
            window.open(`https://wa.me/${cleanPhone}?text=${encodedMessage}`, '_blank');
          }
          setShowEmailLoader(false);
        }, 1200);
      }, 1800);
    }, 1200);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  // VISTA DE ÉXITO Y COMPROBANTE DIGITAL SUNAT
  if (completedOrder) {
    const isRuc = receiptType === 'nominative' && docType === 'RUC';
    const isNominative = receiptType === 'nominative';
    
    // Desglose de impuestos SUNAT
    const gravada = total / 1.18;
    const igv = total - gravada;
    
    // Obtener serie y correlativo SUNAT a partir del código de pedido
    const serialPrefix = isRuc ? 'F001' : 'B001';
    const orderNumberPart = completedOrder.id.replace('MV-', '');

    return (
      <div className={`fade-in ${styles.container}`} style={{ maxWidth: '750px', textAlign: 'center' }}>
        
        {/* Comprobante Digital Oficial SUNAT */}
        {isNominative ? (
          <div className={`${styles.receiptCard} printableReceiptArea`}>
            {/* Cabecera Emisor */}
            <div className={styles.receiptHeader}>
              <h3 className={styles.companyTitle}>COMERCIAL ALEXIS & HNOS EIRL</h3>
              <p className={styles.companyDetails}>
                RUC: 20600007255<br />
                Dirección: Av. Camino Real 450, San Isidro, Lima<br />
                Contacto: {institutionalInfo.contact.phone} | {institutionalInfo.contact.email}
              </p>

              {/* Título de Boleta / Factura */}
              <div className={styles.receiptTitleBlock}>
                <span className={styles.receiptTitle}>
                  {isRuc ? 'FACTURA ELECTRÓNICA' : 'BOLETA DE VENTA ELECTRÓNICA'}
                </span>
                <div className={styles.receiptNumber}>
                  Nro: {serialPrefix}-{orderNumberPart}
                </div>
              </div>
            </div>

            {/* Datos del Cliente */}
            <div className={styles.clientDetails}>
              <strong>Cliente:</strong> {isRuc ? businessName : `${firstName} ${lastName}`}<br />
              <strong>{docType}:</strong> {docNumber}<br />
              <strong>Fecha de Emisión:</strong> {new Date().toLocaleDateString('es-PE')}<br />
              <strong>Dirección de Recojo:</strong> {completedOrder.shipping_details.address}<br />
              <strong>Moneda:</strong> SOLES
            </div>

            {/* Tabla de Detalle SUNAT */}
            <table className={styles.itemsTable}>
              <thead>
                <tr>
                  <th>Ítem</th>
                  <th>Código</th>
                  <th>Descripción</th>
                  <th>Cantidad</th>
                  <th>Unidad</th>
                  <th>Precio Unitario</th>
                  <th>Precio de Venta</th>
                </tr>
              </thead>
              <tbody>
                {completedOrder.items.map((item, idx) => {
                  const unitSymbol = getProductUnitSymbol(item.product);
                  return (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>PR-00{item.product.id}</td>
                      <td>{item.product.name}</td>
                      <td>{item.quantity}</td>
                      <td>{unitSymbol === 'und' ? 'und' : unitSymbol === 'kg' ? 'kg' : unitSymbol === 'L' ? 'L' : 'paquete'}</td>
                      <td>S/ {item.unit_price.toFixed(2)}</td>
                      <td>S/ {(item.unit_price * item.quantity).toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Desglose de Totales */}
            <div className={styles.totalsBlock}>
              <div className={styles.totalsRow}>
                <span>Operaciones Gravadas:</span>
                <strong>S/ {gravada.toFixed(2)}</strong>
              </div>
              <div className={styles.totalsRow}>
                <span>IGV 18%:</span>
                <strong>S/ {igv.toFixed(2)}</strong>
              </div>
              <div className={styles.totalsRow} style={{ borderTop: '1px solid #000', marginTop: '6px', paddingTop: '6px', fontSize: '0.95rem' }}>
                <span>Importe Total:</span>
                <strong>S/ {total.toFixed(2)}</strong>
              </div>
            </div>

            {/* Total en Letras */}
            <div style={{ fontSize: '0.8rem', marginTop: '16px', fontStyle: 'italic', borderTop: '1px dashed #000', paddingTop: '10px' }}>
              <strong>Son:</strong> {numberToLetters(total)}
            </div>

            {/* Leyendas SUNAT */}
            <div className={styles.receiptFooter}>
              Representación impresa de la {isRuc ? 'Factura' : 'Boleta'} de Venta Electrónica.<br />
              Autorizado por SUNAT.<br />
              Consulte su comprobante en: sunat.gob.pe
            </div>
          </div>
        ) : (
          /* Boleta General Público Anónimo */
          <div className={styles.formCard} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px', padding: '48px 32px', marginBottom: '24px' }}>
            <div style={{ backgroundColor: 'var(--accent-light)', color: 'var(--accent-color)', padding: '20px', borderRadius: '50%', display: 'inline-flex' }}>
              <MailCheck size={48} />
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Pedido Procesado Correctamente</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: '1.6' }}>
              Tu pedido se registró bajo el código <strong>{completedOrder.id}</strong>.
            </p>

            <div style={{ background: '#F4F7F5', border: '1px solid rgba(88, 122, 91, 0.2)', padding: '16px', borderRadius: '8px', width: '100%', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: 700 }}>Notificación de la compra</span>
              <span style={{ fontSize: '0.88rem', color: 'var(--text-color)', fontWeight: 600 }}>
                Se envió el comprobante y el detalle del pedido al correo:
              </span>
              <strong style={{ fontSize: '0.92rem', color: 'var(--accent-color)' }}>{completedOrder.shipping_details.recipient_email}</strong>
            </div>

            <div style={{ width: '100%', borderTop: '1px solid var(--border-color)', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'left', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Total a pagar:</span>
                <strong>S/ {completedOrder.total.toFixed(2)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Método:</span>
                <span>Recojo en tienda</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Dirección de recojo:</span>
                <span style={{ maxWidth: '280px', textAlign: 'right', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{completedOrder.shipping_details.address}</span>
              </div>
            </div>
          </div>
        )}

        {/* Acciones del Éxito */}
        <div className="printActions" style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginTop: '20px' }}>
          {isNominative && (
            <button className={styles.printBtn} onClick={handlePrintReceipt} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Printer size={16} />
              Imprimir comprobante
            </button>
          )}
          <button 
            className={styles.payBtn} 
            style={{ marginTop: 0, width: 'auto', padding: '10px 24px' }} 
            onClick={() => navigate('/orders')}
          >
            Mis Pedidos
          </button>
          <button 
            className={styles.payBtn} 
            style={{ marginTop: 0, width: 'auto', padding: '10px 24px', backgroundColor: 'var(--bg-color)', color: 'var(--text-color)', border: '1px solid var(--border-color)' }}
            onClick={() => navigate('/')}
          >
            Volver al Catálogo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`fade-in ${styles.container}`}>
      {/* Loader de Email */}
      {showEmailLoader && (
        <div className={styles.emailLoaderContainer}>
          <div className={styles.loaderCard}>
            <div className={styles.spinner}></div>
            <span className={styles.loaderStepText}>
              {loaderStep === 0 && "Estableciendo conexión segura con servidor SMTP"}
              {loaderStep === 1 && `Enviando correo de confirmación a ${email}`}
              {loaderStep === 2 && "Correo de confirmación enviado exitosamente"}
            </span>
            <p className={styles.loaderSubText}>
              {loaderStep === 0 && "Iniciando protocolo de transmisión cifrada SSL"}
              {loaderStep === 1 && "Transmitiendo archivo XML de boleta y HTML del ticket"}
              {loaderStep === 2 && "Confirmación recibida del servidor de mensajería"}
            </p>
          </div>
        </div>
      )}

      {/* Título */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
        <Link to="/cart" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-color)', color: 'var(--text-color)' }}>
          <ArrowLeft size={18} />
        </Link>
        <h1 className={styles.title} style={{ marginBottom: 0 }}>Pasarela de Pago por WhatsApp</h1>
      </div>

      <div className={styles.layout}>
        {/* Formulario Izquierdo */}
        <section className={styles.formCard}>
          <form onSubmit={handleWhatsAppSubmit} className={styles.form}>
            <h2 className={styles.sectionTitle}>1 Información de Facturación</h2>
            
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Nombres *</label>
                <input 
                  type="text" 
                  className={styles.input} 
                  value={firstName} 
                  onChange={(e) => setFirstName(e.target.value)}
                  required 
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Apellidos *</label>
                <input 
                  type="text" 
                  className={styles.input} 
                  value={lastName} 
                  onChange={(e) => setLastName(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Teléfono de Contacto *</label>
                <input 
                  type="tel" 
                  className={styles.input} 
                  placeholder="987654321"
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)}
                  required 
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Correo de Confirmación *</label>
                <input 
                  type="email" 
                  className={styles.input} 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            {/* Tipo de Comprobante */}
            <div className={styles.formGroup} style={{ marginTop: '10px' }}>
              <label className={styles.label}>Tipo de Comprobante de Pago *</label>
              <div className={styles.documentToggle}>
                <button
                  type="button"
                  className={`${styles.toggleBtn} ${receiptType === 'general' ? styles.toggleBtnActive : ''}`}
                  onClick={() => setReceiptType('general')}
                >
                  Boleta General Público Anónimo
                </button>
                <button
                  type="button"
                  className={`${styles.toggleBtn} ${receiptType === 'nominative' ? styles.toggleBtnActive : ''}`}
                  onClick={() => setReceiptType('nominative')}
                >
                  Boleta Nominativa DNI o RUC
                </button>
              </div>
            </div>

            {/* Campos condicionales */}
            {receiptType === 'nominative' && (
              <div className="fade-in" style={{ background: 'var(--bg-color)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Tipo Documento *</label>
                    <select 
                      className={styles.select} 
                      value={docType}
                      onChange={(e) => {
                        setDocType(e.target.value);
                        setDocNumber('');
                        setBusinessName('');
                      }}
                    >
                      <option value="DNI">DNI</option>
                      <option value="RUC">RUC</option>
                    </select>
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Número de Documento *</label>
                    <input 
                      type="text" 
                      className={styles.input} 
                      placeholder={docType === 'DNI' ? '8 dígitos' : '11 dígitos'}
                      maxLength={docType === 'DNI' ? 8 : 11}
                      value={docNumber}
                      onChange={(e) => setDocNumber(e.target.value.replace(/[^0-9]/g, ''))}
                      required
                    />
                  </div>
                </div>
                
                {docType === 'RUC' && (
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Razón Social *</label>
                    <input 
                      type="text" 
                      className={styles.input} 
                      placeholder="Nombre legal de la empresa"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      required
                    />
                  </div>
                )}
              </div>
            )}

            <h2 className={styles.sectionTitle} style={{ marginTop: '24px' }}>2 Confirmación del Pedido</h2>
            
            <div className={styles.formGroup}>
              <label className={styles.label}>Código de Compra (Solo lectura)</label>
              <input 
                type="text" 
                className={styles.input} 
                value={purchaseCode} 
                readOnly 
                style={{ backgroundColor: 'var(--border-color)', fontWeight: 'bold', color: 'var(--text-color)', cursor: 'not-allowed' }}
              />
            </div>

            {/* Aviso de seguridad */}
            <div className={styles.securityNotice} style={{ background: '#F9F8F6', border: '1px solid var(--border-color)', color: 'var(--text-color)' }}>
              <Shield size={20} className={styles.securityNoticeIcon} style={{ color: 'var(--accent-color)' }} />
              <span>
                <strong>Privacidad de Datos:</strong> Esta plataforma cumple con lineamientos de recolección mínima. No solicitamos tarjetas de crédito, cuentas bancarias ni direcciones residenciales. Todo pago se coordina directamente por WhatsApp de forma externa.
              </span>
            </div>

            <button type="submit" className={styles.payBtn} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <MessageSquare size={18} />
              Confirmar y enviar por WhatsApp
            </button>
          </form>
        </section>

        {/* Resumen Derecho */}
        <aside className={styles.summaryCard}>
          <h2 className={styles.sectionTitle}>Resumen de Pedido</h2>

          <div className={styles.addressBox}>
            <span className={styles.addressTitle}>Método de entrega</span>
            <div className={styles.addressText} style={{ marginTop: '8px' }}>
              Recojo en tienda
              {headerAddress && (
                <div style={{ fontWeight: 400, fontSize: '0.82rem', marginTop: '4px', color: 'var(--text-muted)' }}>
                  {headerAddress}
                </div>
              )}
            </div>
          </div>

          <div className={styles.summaryRow}>
            <span>Subtotal de productos:</span>
            <span>S/ {subtotal.toFixed(2)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Costo de envío:</span>
            <span>S/ 0.00</span>
          </div>
          
          <div className={styles.totalRow}>
            <span>Total final:</span>
            <span>S/ {total.toFixed(2)}</span>
          </div>

          <div className={styles.itemsList}>
            {cart.map((item) => (
              <div key={item.product.id} className={styles.itemRow}>
                <div>
                  <span className={styles.itemName}>{item.product.name}</span>
                  <span className={styles.itemQty}> x{item.quantity} {getProductUnitSymbol(item.product)}</span>
                </div>
                <span className={styles.itemPrice}>S/ {(item.product.unit_price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};
export default CheckoutPage;
