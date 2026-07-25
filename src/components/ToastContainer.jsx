import React from 'react';
import { CheckCircle, XCircle, Info } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import styles from './Toast.module.css';

export const ToastContainer = () => {
  const { toasts } = useStore();

  if (toasts.length === 0) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle size={18} />;
      case 'error':
        return <XCircle size={18} />;
      case 'info':
      default:
        return <Info size={18} />;
    }
  };

  return (
    <div className={styles.toastContainer}>
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className={`${styles.toast} ${styles[toast.type]}`}
        >
          {getIcon(toast.type)}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
};
export default ToastContainer;
