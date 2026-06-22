import React, { useEffect, useRef } from 'react';
import styles from './ConfirmationModal.module.css';
import { formatCurrency } from '../../utils/formatCurrency';

export default function ConfirmationModal({ isOpen, offer, onCancel, onConfirm }) {
  const confirmBtnRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // Focus confirm button when opened
      confirmBtnRef.current?.focus();

      // Lock scroll
      document.body.style.overflow = 'hidden';

      // Key listener for escape
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onCancel();
      };
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = 'unset';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onCancel]);

  if (!isOpen || !offer) return null;

  return (
    <div 
      className={styles.backdrop} 
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className={styles.modal} 
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <h3 id="modal-title" className={styles.title}>Confirm Loan Application</h3>
          <button 
            type="button" 
            className={styles.closeBtn} 
            onClick={onCancel}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        <div className={styles.content}>
          <p className={styles.summaryHeader}>Please review your loan offer summary before proceeding:</p>
          
          <div className={styles.summaryBox}>
            <div className={`${styles.row} ${styles.amountRow}`}>
              <span className={styles.rowLabel}>Lender</span>
              <span className={styles.rowVal}>{offer.lender}</span>
            </div>

            <div className={`${styles.row} ${styles.amountRow}`}>
              <span className={styles.rowLabel}>Loan Amount</span>
              <span className={`${styles.rowVal} ${styles.amountVal}`}>{formatCurrency(offer.amount)}</span>
            </div>

            <div className={styles.row}>
              <span className={styles.rowLabel}>Interest Rate</span>
              <span className={styles.rowVal}>{offer.interestRate}% p.a.</span>
            </div>

            <div className={styles.row}>
              <span className={styles.rowLabel}>Tenure</span>
              <span className={styles.rowVal}>{offer.tenure} Months</span>
            </div>

            <div className={styles.row}>
              <span className={styles.rowLabel}>Monthly EMI</span>
              <span className={styles.rowVal}>{formatCurrency(offer.emi)} / month</span>
            </div>

            <div className={styles.row}>
              <span className={styles.rowLabel}>Processing Fee</span>
              <span className={styles.rowVal}>{formatCurrency(offer.processingFee)}</span>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button 
            type="button" 
            className={`${styles.btn} ${styles.btnCancel}`} 
            onClick={onCancel}
          >
            Cancel
          </button>
          <button 
            type="button" 
            className={`${styles.btn} ${styles.btnConfirm}`} 
            onClick={onConfirm}
            ref={confirmBtnRef}
          >
            Confirm & Apply
          </button>
        </div>
      </div>
    </div>
  );
}
