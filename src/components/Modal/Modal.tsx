import { ReactNode } from 'react';
import styles from './Modal.module.scss';

interface ModalProps {
  children: ReactNode;
  onClose?: () => void;
  
}

export const Modal = ({ 
  children, 
  onClose, 
 
}: ModalProps) => {
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && onClose) {
      onClose();
    }
  };

  return (
    <div className={styles.modal} onClick={handleBackdropClick}>
      <div className={styles.modalContent}>
        {children}
      </div>
    </div>
  );
};
