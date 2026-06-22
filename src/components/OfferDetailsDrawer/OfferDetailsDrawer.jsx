import React, { useEffect } from 'react';
import styles from './OfferDetailsDrawer.module.css';
import { formatCurrency } from '../../utils/formatCurrency';

export default function OfferDetailsDrawer({ isOpen, offer, currentScore, onClose, onApply }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = 'unset';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen || !offer) return null;

  const { lender, amount, interestRate, tenure, processingFee, minScore, logo, emi } = offer;
  const isUnlocked = currentScore >= minScore;
  const scorePercent = Math.min(100, (currentScore / 900) * 100);

  return (
    <div 
      className={styles.backdrop} 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      <div 
        className={styles.drawer} 
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <h3 id="drawer-title" className={styles.title}>Offer Details</h3>
          <button 
            type="button" 
            className={styles.closeBtn} 
            onClick={onClose}
            aria-label="Close details panel"
          >
            &times;
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.lenderHeader}>
            <div className={styles.logo}>{logo}</div>
            <div>
              <h4 className={styles.lenderName}>{lender}</h4>
              <span className={styles.lenderSubtitle}>Verified Softlend Partner Lenders</span>
            </div>
          </div>

          <div className={styles.section}>
            <span className={styles.sectionTitle}>Loan Summary</span>
            <div className={styles.detailsList}>
              <div className={styles.row}>
                <span className={styles.label}>Pre-approved Principal</span>
                <span className={`${styles.value} ${styles.valueHighlight}`}>{formatCurrency(amount)}</span>
              </div>
              <div className={styles.row}>
                <span className={styles.label}>Interest Rate</span>
                <span className={styles.value}>{interestRate}% p.a.</span>
              </div>
              <div className={styles.row}>
                <span className={styles.label}>Repayment Duration</span>
                <span className={styles.value}>{tenure} Months</span>
              </div>
              <div className={styles.row}>
                <span className={styles.label}>Monthly EMI</span>
                <span className={styles.value}>{formatCurrency(emi)}/mo</span>
              </div>
              <div className={styles.row}>
                <span className={styles.label}>Processing Fee</span>
                <span className={styles.value}>{formatCurrency(processingFee)}</span>
              </div>
            </div>
          </div>

          <div className={styles.section}>
            <span className={styles.sectionTitle}>Eligibility Verification</span>
            <div className={styles.scoreProgressBox}>
              <div className={styles.scoreLabelRow}>
                <span className={styles.label}>Bureau Score Requirement</span>
                <span className={styles.value}>{currentScore} / {minScore} min</span>
              </div>
              <div className={styles.scoreProgressBar} aria-hidden="true">
                <div 
                  className={styles.scoreProgressBarFill} 
                  style={{ 
                    width: `${scorePercent}%`,
                    backgroundColor: isUnlocked ? 'var(--color-success)' : 'var(--color-warning)'
                  }} 
                />
              </div>
              <span className={styles.label} style={{ fontSize: '11px', marginTop: '2px' }}>
                {isUnlocked 
                  ? '✓ Excellent! Your credit score meets or exceeds requirements.' 
                  : `⚠️ Score is short by ${minScore - currentScore} points. Simulate improvements to unlock.`
                }
              </span>
            </div>
          </div>

          <div className={styles.section}>
            <span className={styles.sectionTitle}>Key Benefits</span>
            <div className={styles.checklist}>
              <div className={styles.checkItem}>
                <svg className={styles.checkIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
                <span>Zero pre-payment charges or penalties</span>
              </div>
              <div className={styles.checkItem}>
                <svg className={styles.checkIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
                <span>100% paperless digital verification</span>
              </div>
              <div className={styles.checkItem}>
                <svg className={styles.checkIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
                <span>Instant disbursal upon confirmation</span>
              </div>
            </div>
          </div>
        </div>

        {isUnlocked && (
          <div className={styles.footer}>
            <button 
              type="button" 
              className={styles.actionBtn} 
              onClick={() => onApply({ lender, amount, interestRate, tenure, emi, processingFee })}
            >
              Apply Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
