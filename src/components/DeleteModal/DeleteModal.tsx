import { Button } from '../Button/Button';
import { Modal } from '../Modal/Modal';
import styles from './DeleteModal.module.scss';

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const DeleteModal = ({ 
  isOpen, 
  onClose, 
  onConfirm 
}: DeleteModalProps) => {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} showCloseButton={false}>
      <div className={styles.deleteModal}>
        <p className={styles.deleteText}>Точно удалить задачу?</p>
        <div className={styles.deleteModalActions}>
          <Button title="Удалить" onClick={onConfirm} />
          <Button title="Выйти" outline onClick={onClose} />
        </div>
      </div>
    </Modal>
  );
};