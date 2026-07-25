import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import styles from './CustomerService.module.css';

export const CustomerServicePage = () => {
  const { institutionalInfo, headerAddress } = useStore();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('comprar'); // 'comprar', 'privacidad'

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const section = searchParams.get('section');
    if (section && ['comprar', 'privacidad'].includes(section)) {
      setActiveTab(section);
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className={`fade-in ${styles.container}`}>
      <h1 className={styles.pageTitle}>Servicio al Cliente</h1>

      <div className={styles.layout}>
        {/* Panel Izquierdo */}
        <aside className={styles.sidebar}>
          <button
            className={`${styles.sidebarBtn} ${activeTab === 'comprar' ? styles.sidebarBtnActive : ''}`}
            onClick={() => setActiveTab('comprar')}
          >
            Guía de compras
          </button>
          <button
            className={`${styles.sidebarBtn} ${activeTab === 'privacidad' ? styles.sidebarBtnActive : ''}`}
            onClick={() => setActiveTab('privacidad')}
          >
            Políticas de Privacidad
          </button>
        </aside>

        {/* Panel Derecho */}
        <main className={styles.contentCard}>
          {activeTab === 'comprar' && (
            <div className="fade-in">
              <h2 className={styles.sectionTitle}>Guía de compras</h2>
              <div className={styles.helpContent}>
                <p>Comprar en nuestra tienda digital es ágil, seguro y directo. Sigue los siguientes pasos:</p>
                
                <h3>Paso 1 Selecciona tus artículos</h3>
                <p>Explora el catálogo y añade los productos que necesites a la bolsa de compras. Si deseas conocer detalles específicos, ingresa a la ficha técnica del producto.</p>
                
                <h3>Paso 2 Ingresa a tu cuenta</h3>
                <p>Puedes registrar una cuenta tradicional ingresando tus datos o iniciar sesión instantáneamente con tu cuenta de Google.</p>
                
                <h3>Paso 3 Completa el pedido</h3>
                <p>Ve a la bolsa de compras y pulsa en continuar. En la pasarela de checkout, ingresa tu nombre y número de teléfono. Los pedidos se programan bajo la única modalidad de recojo en tienda.</p>
                
                <h3>Paso 4 Envía la confirmación por WhatsApp</h3>
                <p>Al procesar la solicitud, se generará un código único de compra. Haz clic en el botón de confirmación para redirigirte a WhatsApp con un mensaje preconfigurado detallando el código y monto exacto de la orden. Coordina el pago y la entrega física con nuestro equipo de atención.</p>
              </div>
            </div>
          )}

          {activeTab === 'privacidad' && (
            <div className="fade-in">
              <h2 className={styles.sectionTitle}>Políticas de Privacidad</h2>
              <div className={styles.helpContent}>
                <p>En cumplimiento de la Ley de Protección de Datos Personales en el Perú, te informamos sobre el tratamiento seguro y minimizado de tu información:</p>
                
                <h3>1 Recolección mínima de datos</h3>
                <p>Nuestra plataforma opera bajo estándares estrictos de minimización. Únicamente recopilamos tu nombre, apellido y número telefónico para la coordinación directa de tu orden. No registramos datos de localización, mapas, direcciones domiciliarias ni información de tarjetas bancarias.</p>
                
                <h3>2 Finalidad exclusiva del tratamiento</h3>
                <p>Los datos suministrados se utilizan con el único fin de procesar el código de compra y validar tu identidad al momento de recoger el pedido de forma presencial en la dirección del minimarket: <strong>{headerAddress || 'Nuestra Sucursal'}</strong>.</p>

                <h3>3 Seguridad y encriptación</h3>
                <p>Tus claves de acceso se enmascaran de forma encriptada en la base de datos simulada y el almacenamiento local. La pasarela de pagos redirige al canal de WhatsApp, garantizando que ninguna credencial bancaria o financiera sea solicitada o guardada en nuestros servidores.</p>

                <h3>4 Ejercicio de derechos ARCO</h3>
                <p>Puedes solicitar el acceso, rectificación, cancelación y oposición de tus datos personales enviando un mensaje directo al correo electrónico de soporte: <strong>{institutionalInfo.contact.email}</strong>.</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
export default CustomerServicePage;
