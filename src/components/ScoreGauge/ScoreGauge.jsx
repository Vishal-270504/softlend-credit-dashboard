import React, { useEffect, useState } from 'react';
import styles from './ScoreGauge.module.css';
import { getScoreColor } from '../../utils/scoreHelpers';

export default function ScoreGauge({ score, label = "CIBIL Score" }) {
  const radius = 80;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const [offset, setOffset] = useState(circumference);

  // Normalize score between 300 and 900 for credit rating gauge
  const min = 300;
  const max = 900;
  const clampedScore = Math.max(min, Math.min(max, score));
  const percentage = (clampedScore - min) / (max - min);

  useEffect(() => {
    // Animate stroke on load
    const progressOffset = circumference - (percentage * circumference);
    const timer = setTimeout(() => {
      setOffset(progressOffset);
    }, 100);
    return () => clearTimeout(timer);
  }, [percentage, circumference]);

  const currentColor = getScoreColor(score);

  return (
    <div className={styles.gaugeContainer}>
      <svg className={styles.svg} viewBox="0 0 200 200" width="200" height="200">
        <circle
          className={styles.circleBg}
          cx="100"
          cy="100"
          r={radius}
        />
        <circle
          className={styles.circleVal}
          cx="100"
          cy="100"
          r={radius}
          stroke={currentColor}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className={styles.textContainer}>
        <span className={styles.score}>{score}</span>
        <span className={styles.label}>{label}</span>
      </div>
    </div>
  );
}
