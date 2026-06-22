import React from 'react';
import styles from './OfferCard.module.css';
import { formatCurrency } from '../../utils/formatCurrency';

export default function OfferCard({ offer, currentScore, onAccept, onSelect }) {
  const { id, lender, amount, interestRate, tenure, processingFee, minScore, logo } = offer;
  const isUnlocked = currentScore >= minScore;
  const pointsNeeded = minScore - currentScore;

  // EMI Calculation: [P x R x (1+R)^N]/[(1+R)^N-1]
  const calculateEMI = () => {
    const P = amount;
    const r = (interestRate / 12) / 100; // monthly rate
    const n = tenure; // months
    if (r === 0) return P / n;
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(emi);
  };

  const emiVal = calculateEMI();

  const handleCardClick = (e) => {
    if (e.target.closest('button')) return;
    if (onSelect) {
      onSelect({ ...offer, emi: emiVal });
    }
  };

  return (
    <article 
      className={`${styles.card} ${isUnlocked ? styles.unlockedCard : styles.lockedCard} animate-fade-in`}
      onClick={handleCardClick}
      style={{ cursor: 'pointer' }}
      aria-label={`${lender} loan offer for ${formatCurrency(amount)}`}
    >
      {!isUnlocked && (
        <div className={styles.overlay} aria-hidden="true">
          <div className={styles.lockContainer}>
            <svg
              className={styles.lockIcon}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            <span className={styles.lockText}>Offer Locked</span>
            <span className={styles.pointsNeeded}>Needs {pointsNeeded} more points</span>
          </div>
        </div>
      )}

      <div>
        <div className={styles.header}>
          <div className={styles.lenderInfo}>
            <div className={styles.logo}>{logo}</div>
            <h4 className={styles.lenderName}>{lender}</h4>
          </div>
          <span className={styles.minScoreBadge}>Min Score: {minScore}</span>
        </div>

        <div className={styles.amount}>
          {formatCurrency(amount)}
        </div>

        <div className={styles.grid}>
          <div>
            <span className={styles.metaLabel}>Interest Rate</span>
            <div className={styles.metaVal}>{interestRate}% p.a.</div>
          </div>
          <div>
            <span className={styles.metaLabel}>Tenure</span>
            <div className={styles.metaVal}>{tenure} Months</div>
          </div>
          <div>
            <span className={styles.metaLabel}>Monthly EMI</span>
            <div className={styles.metaVal}>{formatCurrency(emiVal)}/mo</div>
          </div>
          <div>
            <span className={styles.metaLabel}>Processing Fee</span>
            <div className={styles.metaVal}>{formatCurrency(processingFee)}</div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`${styles.btn} ${!isUnlocked ? styles.btnDisabled : ''}`}
        disabled={!isUnlocked}
        onClick={() => onAccept({ ...offer, emi: emiVal })}
        aria-label={isUnlocked ? `Accept loan offer from ${lender}` : `Offer from ${lender} is locked. Improve credit score by ${pointsNeeded} points to unlock.`}
      >
        {isUnlocked ? 'Accept Offer' : 'Locked'}
      </button>
    </article>
  );
}
