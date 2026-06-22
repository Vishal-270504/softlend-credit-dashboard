import React from 'react';
import styles from './ErrorState.module.css';

export default function ErrorState({ message, onRetry }) {
  return (
    <div className={`${styles.container} animate-fade-in`} role="alert">
      <svg
        className={styles.icon}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        />
      </svg>
      <h3 className={styles.title}>Something went wrong</h3>
      <p className={styles.message}>{message || 'Unable to sync data with the Credit Bureau.'}</p>
      {onRetry && (
        <button type="button" className={styles.btn} onClick={onRetry}>
          Retry Connection
        </button>
      )}
    </div>
  );
}
