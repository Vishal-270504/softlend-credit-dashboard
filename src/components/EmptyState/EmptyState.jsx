import React from 'react';
import styles from './EmptyState.module.css';

export default function EmptyState({ onCTA }) {
  return (
    <div className={`${styles.container} animate-fade-in`}>
      <svg
        className={styles.illustration}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
      <h3 className={styles.title}>No Offers Available Yet</h3>
      <p className={styles.description}>
        Lenders require a higher credit score. Improve your credit profile to unlock flexible personal and premium loan options.
      </p>
      {onCTA && (
        <button type="button" className={styles.btn} onClick={onCTA}>
          View Improvement Plan
        </button>
      )}
    </div>
  );
}
