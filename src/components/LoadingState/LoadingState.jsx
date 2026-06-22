import React from 'react';
import styles from './LoadingState.module.css';

export default function LoadingState({ count = 3 }) {
  const skeletons = Array.from({ length: count });

  return (
    <div className={styles.skeletonGrid} aria-label="Loading content..." aria-busy="true">
      {skeletons.map((_, index) => (
        <div key={index} className={styles.skeletonCard}>
          <div className={styles.header}>
            <div className={`${styles.logo} ${styles.shimmer}`} />
            <div className={`${styles.badge} ${styles.shimmer}`} />
          </div>
          <div className={`${styles.title} ${styles.shimmer}`} />
          <div className={`${styles.amount} ${styles.shimmer}`} />
          
          <div className={styles.grid}>
            <div className={styles.item}>
              <div className={`${styles.label} ${styles.shimmer}`} />
              <div className={`${styles.value} ${styles.shimmer}`} />
            </div>
            <div className={styles.item}>
              <div className={`${styles.label} ${styles.shimmer}`} />
              <div className={`${styles.value} ${styles.shimmer}`} />
            </div>
            <div className={styles.item}>
              <div className={`${styles.label} ${styles.shimmer}`} />
              <div className={`${styles.value} ${styles.shimmer}`} />
            </div>
            <div className={styles.item}>
              <div className={`${styles.label} ${styles.shimmer}`} />
              <div className={`${styles.value} ${styles.shimmer}`} />
            </div>
          </div>

          <div className={`${styles.button} ${styles.shimmer}`} />
        </div>
      ))}
    </div>
  );
}
