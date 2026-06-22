import React from 'react';
import styles from './PotentialScoreCard.module.css';

export default function PotentialScoreCard({ currentScore, potentialScore }) {
  const min = 300;
  const max = 900;

  // Calculate percentages for progress bars
  const currentPercentage = ((currentScore - min) / (max - min)) * 100;
  const potentialPercentage = ((potentialScore - min) / (max - min)) * 100;
  const gain = potentialScore - currentScore;

  return (
    <section className={`${styles.card} animate-fade-in`} aria-labelledby="potential-score-title">
      <h3 id="potential-score-title" className={styles.title}>Potential Score Tracker</h3>

      <div className={styles.scoreRow}>
        <div className={styles.scoreItem}>
          <span className={styles.scoreLabel}>Current Score</span>
          <span className={styles.scoreVal}>{currentScore}</span>
        </div>

        <svg
          style={{ width: '24px', height: '24px', color: 'var(--text-muted)' }}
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
            d="M13 5l7 7-7 7M5 5l7 7-7 7"
          />
        </svg>

        <div className={styles.scoreItem}>
          <span className={styles.scoreLabel}>Potential Score</span>
          <span className={`${styles.scoreVal} ${styles.potentialVal}`}>{potentialScore}</span>
        </div>
      </div>

      <div className={styles.progressContainer}>
        <div className={styles.progressBarTrack}>
          {/* Potential fill (underneath/wider) */}
          <div 
            className={styles.progressBarFill} 
            style={{ width: `${potentialPercentage}%`, backgroundColor: '#3b82f6' }}
            aria-hidden="true"
          />
          {/* Current fill (on top/narrower) */}
          <div 
            className={styles.progressBarFill} 
            style={{ 
              width: `${currentPercentage}%`, 
              position: 'absolute', 
              top: 0, 
              left: 0,
              background: 'linear-gradient(90deg, #10b981, #10b981)' 
            }}
            aria-hidden="true"
          />
          {/* Divider marker between current and potential */}
          <div 
            className={styles.progressBarMarker} 
            style={{ left: `${currentPercentage}%` }}
            aria-hidden="true"
          />
        </div>
        <div className={styles.progressLabels}>
          <span>300 (Poor)</span>
          <span>{currentScore} (Current)</span>
          <span>900 (Excellent)</span>
        </div>
      </div>

      <div className={styles.footerText}>
        {gain > 0 ? (
          <span>
            Implementing these improvements could boost your credit score by <strong>+{gain} points</strong>, unlocking better rates.
          </span>
        ) : (
          <span>Select actions in the Simulator below to visualize your potential credit growth.</span>
        )}
      </div>
    </section>
  );
}
