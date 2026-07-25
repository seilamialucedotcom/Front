import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Mail, Phone } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import styles from './Footer.module.css';

export const Footer = () => {
  const { institutionalInfo, logoUrl } = useStore();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Columna 1: Marca con Logotipo e Imagen simultáneos */}
          <div className={styles.column}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              {logoUrl ? (
                <img 
                  src={logoUrl} 
                  alt={institutionalInfo.name} 
                  style={{ maxHeight: '36px', maxWidth: '90px', objectFit: 'contain' }} 
                />
              ) : (
                <ShoppingBag size={24} className={styles.contactIcon} style={{ color: 'var(--accent-color)' }} />
              )}
              <strong style={{ fontSize: '1.1rem' }}>{institutionalInfo.name}</strong>
            </div>
            <p className={styles.brandText} style={{ fontSize: '0.82rem', lineHeight: '1.5', color: 'var(--text-muted)' }}>
              Alimentación consciente y productos locales premium directamente en nuestra tienda física.
            </p>
          </div>

          {/* Columna 2: Enlaces Rápidos Unificados */}
          <div className={styles.column}>
            <h3 className={styles.title}>Servicio al Cliente</h3>
            <ul className={styles.list}>
              <li>
                <Link to="/servicio-cliente?section=comprar" className={styles.link}>
                  Guía de compras
                </Link>
              </li>
              <li>
                <Link to="/servicio-cliente?section=privacidad" className={styles.link}>
                  Políticas de Privacidad
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto Mínimo */}
          <div className={styles.column}>
            <h3 className={styles.title}>Contacto</h3>
            <ul className={styles.list} style={{ gap: '10px' }}>
              <li className={styles.contactItem} style={{ fontSize: '0.82rem' }}>
                <Phone size={14} className={styles.contactIcon} />
                <span>{institutionalInfo.contact.phone}</span>
              </li>
              <li className={styles.contactItem} style={{ fontSize: '0.82rem' }}>
                <Mail size={14} className={styles.contactIcon} />
                <span>{institutionalInfo.contact.email}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
