import React from 'react';
import styles from './ScoreCard.module.css';
import ScoreGauge from '../ScoreGauge/ScoreGauge';
import { getScoreColor, getScoreCategory } from '../../utils/scoreHelpers';

export default function ScoreCard({ score, lastUpdated }) {
  const currentColor = getScoreColor(score);
  const scoreCategory = getScoreCategory(score);

  return (
    <section 
      className={`${styles.card} animate-fade-in`} 
      style={{ '--currentColor': currentColor }}
      aria-labelledby="hero-score-title"
    >
      <h3 id="hero-score-title" className="sr-only">Your Credit Score Overview</h3>
      <div className={styles.gaugeWrapper}>
        <ScoreGauge score={score} label="CIBIL Score" />
      </div>
      <div 
        className={styles.statusText} 
        style={{ color: currentColor }}
      >
        Your score is {scoreCategory.label}
      </div>
      <div className={styles.lastUpdated}>
        Last updated on {lastUpdated}
      </div>
    </section>
  );
}
