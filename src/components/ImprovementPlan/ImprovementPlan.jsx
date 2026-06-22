import React from 'react';
import styles from './ImprovementPlan.module.css';

export default function ImprovementPlan({ factors, checkedImprovements, onToggleImprovement }) {
  // Sort factors by impact (High, then Medium, then Low) to satisfy "Steps in priority order. High impact first."
  const sortedFactors = React.useMemo(() => {
    const priorityMap = { high: 3, medium: 2, low: 1 };
    return [...factors].sort((a, b) => {
      const aVal = priorityMap[a.impact.toLowerCase()] || 0;
      const bVal = priorityMap[b.impact.toLowerCase()] || 0;
      return bVal - aVal; // Descending
    });
  }, [factors]);

  const getPriorityBadgeStyles = (impact) => {
    switch (impact.toLowerCase()) {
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

  return (
    <section className={`${styles.container} animate-fade-in`} aria-labelledby="improvement-plan-title">
      <h3 id="improvement-plan-title" className={styles.title}>
        <svg
          style={{ width: '20px', height: '20px', color: 'var(--color-accent)' }}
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
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
        Action Plan & Score Simulator
      </h3>

      <div className={styles.timeline}>
        {sortedFactors.map((factor, index) => {
          const isChecked = checkedImprovements.has(factor.id);
          const priorityStyles = getPriorityBadgeStyles(factor.impact);

          return (
            <div
              key={factor.id}
              className={`${styles.timelineItem} ${isChecked ? styles.timelineItemChecked : ''}`}
            >
              <div className={styles.marker} aria-hidden="true" />
              
              <div className={styles.itemHeader}>
                <span className={styles.stepNum}>Step {index + 1}</span>
                <div className={styles.badgeRow}>
                  <span 
                    className={styles.priorityBadge} 
                    style={priorityStyles}
                  >
                    {factor.impact} Priority
                  </span>
                  <span className={styles.gainBadge}>
                    +{factor.gain} pts
                  </span>
                </div>
              </div>

              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  className={styles.checkboxInput}
                  checked={isChecked}
                  onChange={() => onToggleImprovement(factor.id)}
                  aria-label={`Simulate completing step ${index + 1}: ${factor.action}`}
                />
                <span className={styles.actionText}>{factor.action}</span>
              </label>
            </div>
          );
        })}
      </div>
    </section>
  );
}
