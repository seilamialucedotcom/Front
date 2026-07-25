import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import styles from './Login.module.css';

const GOOGLE_ACCOUNTS = [
  { name: 'Gonzalo Vera', email: 'gonzalo@vera.digital' },
  { name: 'María García', email: 'maria.garcia@gmail.com' },
  { name: 'Carlos Mendoza', email: 'carlos.mendoza@gmail.com' }
];

export const RegisterPage = () => {
  const { registerUser, loginWithGoogle, institutionalInfo, logoUrl } = useStore();
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    const result = registerUser({
      first_name: firstName,
      last_name: lastName,
      email: email,
      password: password
    });

    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
  };

  const handleGoogleSelect = (acc) => {
    loginWithGoogle(acc.email, acc.name);
    setShowGoogleModal(false);
    navigate('/');
  };

  return (
    <div className={`fade-in ${styles.loginWrapper}`}>
      {/* Modal Google Account Selector */}
      {showGoogleModal && (
        <div className={styles.googleOverlay}>
          <div className={styles.googleModal}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>Registrarse con Google</span>
              <button onClick={() => setShowGoogleModal(false)} style={{ padding: '4px', borderRadius: '50%', backgroundColor: 'var(--bg-color)' }}>
                <X size={16} />
              </button>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '24px' }}>
              Selecciona una cuenta de Google para registrarte en la tienda
            </p>
            
            <div className={styles.accountsList}>
              {GOOGLE_ACCOUNTS.map((acc, index) => (
                <button 
                  key={index} 
                  type="button" 
                  className={styles.accountItem}
                  onClick={() => handleGoogleSelect(acc)}
                >
                  <div className={styles.avatarCircle}>
                    {acc.name[0]}
                  </div>
                  <div className={styles.accountInfo}>
                    <span className={styles.accountName}>{acc.name}</span>
                    <span className={styles.accountEmail}>{acc.email}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className={styles.loginCard}>
        {/* Renderizado de Logotipo e Imagen simultáneos */}
        <div className={styles.logoTitle} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '24px' }}>
          {logoUrl ? (
            <img 
              src={logoUrl} 
              alt={institutionalInfo.name} 
              style={{ maxHeight: '38px', maxWidth: '90px', objectFit: 'contain' }} 
            />
          ) : (
            <ShoppingBag size={30} strokeWidth={2.5} />
          )}
          <span style={{ fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.5px' }}>
            {institutionalInfo.logoText || "Minimarket"}
          </span>
        </div>

        <h1 className={styles.title}>Registrar Cuenta</h1>
        <p className={styles.subtitle}>Crea tu cuenta de cliente para empezar a comprar</p>

        {error && (
          <div className={styles.errorAlert}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Nombre *</label>
            <input
              type="text"
              className={styles.input}
              placeholder="Gonzalo"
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
              placeholder="Vera"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Correo Electrónico *</label>
            <input
              type="email"
              className={styles.input}
              placeholder="gonzalo@vera.digital"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Contraseña *</label>
            <input
              type="password"
              className={styles.input}
              placeholder="Escribe tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Confirmar Contraseña *</label>
            <input
              type="password"
              className={styles.input}
              placeholder="Confirma tu contraseña"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Crear Cuenta
          </button>
        </form>

        {/* Separador */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '24px 0 16px 0', width: '100%' }}>
          <span style={{ position: 'absolute', background: 'var(--card-bg)', padding: '0 12px', fontSize: '0.78rem', color: 'var(--text-light)', zIndex: 1 }}>o</span>
          <hr style={{ border: '0', borderTop: '1px solid var(--border-color)', width: '100%' }} />
        </div>

        {/* Botón Google */}
        <button 
          type="button" 
          className={styles.googleBtn}
          onClick={() => setShowGoogleModal(true)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" style={{ marginRight: '10px', verticalAlign: 'middle' }}>
            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.9h6.6c-.28 1.5-1.12 2.77-2.38 3.63v3.02h3.85c2.25-2.07 3.55-5.12 3.55-8.7A10.1 10.1 0 0023.745 12.27z" />
            <path fill="#34A853" d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-3.85-3.02c-1.07.72-2.44 1.16-4.11 1.16-3.17 0-5.85-2.14-6.81-5.02H1.3v3.1A12 12 0 0012 24z" />
            <path fill="#FBBC05" d="M5.19 14.21a7.17 7.17 0 010-2.42V8.69H1.3a12 12 0 000 6.62l3.89-3.1z" />
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.96 1.19 15.24 0 12 0A12 12 0 001.3 8.69l3.89 3.1c.96-2.88 3.64-5.04 6.81-5.04z" />
          </svg>
          Registrarse con Google
        </button>

        <div className={styles.footerLinks}>
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className={styles.link}>
            Inicia sesión aquí
          </Link>
        </div>
      </div>
    </div>
  );
};
export default RegisterPage;
