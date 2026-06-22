import React from 'react';
import styles from './FactorCard.module.css';

export default function FactorCard({ factor }) {
  const { name, current, ideal, impact, gain, action } = factor;

  const getImpactStyles = (impactLevel) => {
    switch (impactLevel.toLowerCase()) {
      case 'high':
        return {
          color: 'var(--color-danger)',
          backgroundColor: 'rgba(220, 38, 38, 0.08)'
        };
      case 'medium':
        return {
          color: 'var(--color-warning)',
          backgroundColor: 'rgba(245, 158, 11, 0.08)'
        };
      case 'low':
      default:
        return {
          color: 'var(--color-success)',
          backgroundColor: 'rgba(22, 163, 74, 0.08)'
        };
    }
  };

  const badgeStyle = getImpactStyles(impact);

  return (
    <article className={`${styles.card} animate-fade-in`}>
      <div className={styles.header}>
        <h4 className={styles.factorName}>{name}</h4>
        <span 
          className={styles.badge} 
          style={badgeStyle}
        >
          {impact} Impact
        </span>
      </div>

      <div className={styles.valuesGrid}>
        <div>
          <span className={styles.valueLabel}>Current</span>
          <div className={styles.value}>{current}</div>
        </div>
        <div>
          <span className={styles.valueLabel}>Ideal</span>
          <div className={styles.value}>{ideal}</div>
        </div>
      </div>

      <div className={styles.gainSection}>
        <svg
          className={styles.gainIcon}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M9 11l3-3m0 0l3 3m-3-3v8m0-13a9 9 0 110 18 9 9 0 010-18z"
          />
        </svg>
        <span style={{ color: 'var(--color-success)' }}>+{gain} Points Est. Gain</span>
      </div>

      <div className={styles.action}>
        <strong>Action:</strong> {action}
      </div>
    </article>
  );
}
