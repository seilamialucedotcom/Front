import React, { useState } from 'react';
import { MapPin, Store, Navigation, Shield } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import styles from './DeliveryModal.module.css';

const DISTRICT_FEES = {
  'San Isidro': 5.00,
  'Miraflores': 6.00,
  'Surco': 7.00,
  'La Molina': 8.00,
  'Magdalena': 5.00,
  'Lince': 4.50
};

export const DeliveryModal = () => {
  const { 
    showDeliveryModal, 
    saveDeliverySession, 
    activeBranch,
    showToast
  } = useStore();

  const [method, setMethod] = useState('delivery'); // 'delivery' o 'pickup'
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState('San Isidro');
  const [isGpsLocating, setIsGpsLocating] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [legalAccepted, setLegalAccepted] = useState(false);

  if (!showDeliveryModal) return null;

  // Simulación de GPS actual
  const handleGpsLocate = () => {
    setIsGpsLocating(true);
    setIsConfirmed(false);

    setTimeout(() => {
      let mockAddress = '';
      switch (district) {
        case 'Miraflores':
          mockAddress = 'Av. Larco 770, Miraflores';
          break;
        case 'San Isidro':
          mockAddress = 'Av. Camino Real 450, San Isidro';
          break;
        case 'Surco':
          mockAddress = 'Av. Primavera 1220, Santiago de Surco';
          break;
        case 'La Molina':
          mockAddress = 'Av. Raúl Ferrero 1500, La Molina';
          break;
        case 'Lince':
          mockAddress = 'Av. Arequipa 1810, Lince';
          break;
        case 'Magdalena':
        default:
          mockAddress = 'Jirón Huamanga 390, Magdalena del Mar';
          break;
      }
      setAddress(mockAddress);
      setIsGpsLocating(false);
      setIsConfirmed(true);
      showToast('Ubicación GPS obtenida exitosamente', 'success');
    }, 1200);
  };

  const handleConfirmAddress = () => {
    if (!address.trim()) {
      showToast('Por favor, ingresa una dirección.', 'error');
      return;
    }
    setIsConfirmed(true);
    showToast('Dirección de entrega confirmada.', 'success');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (method === 'delivery' && (!address.trim() || !isConfirmed)) {
      showToast('Por favor, ingresa y confirma tu ubicación antes de enviar.', 'error');
      return;
    }

    if (!legalAccepted) {
      showToast('Debes aceptar las políticas de protección de datos.', 'error');
      return;
    }

    const fee = method === 'pickup' ? 0.00 : (DISTRICT_FEES[district] || 5.00);
    const finalAddress = method === 'pickup' ? `Sucursal: ${activeBranch}` : address;

    saveDeliverySession({
      method,
      address: finalAddress,
      district: method === 'pickup' ? 'N/A' : district,
      fee
    });
  };

  const isSubmitDisabled = method === 'delivery' 
    ? (!address.trim() || !isConfirmed || !legalAccepted || isGpsLocating)
    : !legalAccepted;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* Encabezado */}
        <div className={styles.header}>
          <h2 className={styles.title}>¿Cómo deseas recibir tu pedido?</h2>
          <p className={styles.subtitle}>
            Configura tu ubicación para ver los tiempos y costos de entrega adecuados
          </p>
        </div>

        {/* Cuerpo */}
        <div className={styles.body}>
          {/* Toggles de Tipo de entrega */}
          <div className={styles.methodToggle}>
            <button
              type="button"
              className={`${styles.toggleBtn} ${method === 'delivery' ? styles.toggleBtnActive : ''}`}
              onClick={() => {
                setMethod('delivery');
                setIsConfirmed(false);
              }}
            >
              <MapPin size={24} />
              <span className={styles.methodTitle}>Despacho a Domicilio</span>
            </button>
            <button
              type="button"
              className={`${styles.toggleBtn} ${method === 'pickup' ? styles.toggleBtnActive : ''}`}
              onClick={() => setMethod('pickup')}
            >
              <Store size={24} />
              <span className={styles.methodTitle}>Recojo en Tienda</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            {method === 'delivery' ? (
              <>
                {/* Selector de Distrito */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>Selecciona tu Distrito *</label>
                  <select
                    className={styles.select}
                    value={district}
                    onChange={(e) => {
                      setDistrict(e.target.value);
                      setIsConfirmed(false); // Forzar re-confirmar si cambia distrito
                    }}
                  >
                    {Object.keys(DISTRICT_FEES).map((d) => (
                      <option key={d} value={d}>
                        {d} (Envío S/ {DISTRICT_FEES[d].toFixed(2)})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Caja de Texto Dirección */}
                <div className={styles.formGroup}>
                  <label className={styles.label}>Dirección de Despacho *</label>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="Escribe tu calle, número y departamento..."
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      setIsConfirmed(false);
                    }}
                    required
                  />
                </div>

                {/* Botón GPS */}
                <button
                  type="button"
                  className={`${styles.gpsBtn} ${isGpsLocating ? styles.gpsBtnActive : ''}`}
                  onClick={handleGpsLocate}
                  disabled={isGpsLocating}
                >
                  <Navigation size={14} className={isGpsLocating ? 'spin' : ''} />
                  {isGpsLocating ? 'Detectando señal GPS...' : 'Usar mi ubicación actual'}
                </button>

                {/* Botón de Confirmación Ubicación */}
                <button
                  type="button"
                  className={styles.gpsBtn}
                  style={{ borderColor: 'var(--border-color)', color: 'var(--text-color)' }}
                  onClick={handleConfirmAddress}
                  disabled={!address.trim()}
                >
                  Confirmar ubicación actual
                </button>
              </>
            ) : (
              /* Recojo en Tienda */
              <div className={styles.pickupNotice}>
                <p>Retirarás tus productos de manera gratuita en nuestra sucursal activa:</p>
                <div className={styles.pickupAddress}>
                  <Store size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                  {activeBranch}
                </div>
                <small style={{ color: 'var(--text-light)', display: 'block', marginTop: '8px' }}>
                  *Puedes cambiar la sucursal de recojo en la barra superior.
                </small>
              </div>
            )}

            {/* Aviso Legal - Ley de Protección de Datos Personales N° 29733 */}
            <div className={styles.legalBox}>
              <label className={styles.legalLabel}>
                <input
                  type="checkbox"
                  className={styles.checkboxInput}
                  checked={legalAccepted}
                  onChange={(e) => setLegalAccepted(e.target.checked)}
                />
                <span>
                  <Shield size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle', color: 'var(--accent-color)' }} />
                  Acepto el tratamiento de mis datos de localización. Entiendo que esta información se recopila bajo el principio de finalidad y consentimiento informado (conforme a la <strong>Ley N° 29733 - Perú</strong>) con el único objetivo de calcular los costos de envío y gestionar la entrega de mis pedidos.
                </span>
              </label>
            </div>

            {/* Botón final */}
            <button
              type="submit"
              className={styles.actionBtn}
              disabled={isSubmitDisabled}
            >
              {method === 'delivery' ? 'Enviar a esta dirección' : 'Confirmar recojo en tienda'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
export default DeliveryModal;
