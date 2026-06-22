import React, { useMemo } from 'react';
import styles from './DashboardPage.module.css';
import ScoreCard from '../../components/ScoreCard/ScoreCard';
import PotentialScoreCard from '../../components/PotentialScoreCard/PotentialScoreCard';
import FactorCard from '../../components/FactorCard/FactorCard';
import ImprovementPlan from '../../components/ImprovementPlan/ImprovementPlan';
import { calculatePotentialScore } from '../../utils/calculatePotentialScore';

export default function DashboardPage({
  userData,
  factors,
  checkedImprovements,
  onToggleImprovement,
  onViewOffers
}) {
  const currentScore = userData.currentScore;

  // Calculate simulated score live
  const simulatedScore = useMemo(() => {
    return calculatePotentialScore(currentScore, factors, checkedImprovements);
  }, [currentScore, factors, checkedImprovements]);

  // Determine unlock status banners based on simulated score thresholds
  const bannerStatus = useMemo(() => {
    if (simulatedScore >= 700 && currentScore < 700) {
      return {
        show: true,
        text: '🔥 Premium Offers Unlocked! Your simulated score qualifies you for the lowest rates on the market.',
        ctaLabel: 'View Premium Offers'
      };
    }
    if (simulatedScore >= 650 && currentScore < 650) {
      return {
        show: true,
        text: '🎉 New Offers Unlocked! You have expanded your lender options. Continue building to access premium rates.',
        ctaLabel: 'View Unlocked Offers'
      };
    }
    return { show: false, text: '', ctaLabel: '' };
  }, [simulatedScore, currentScore]);

  return (
    <div className={styles.pageContainer}>
      {bannerStatus.show && (
        <div className={styles.simulatorBanner} role="status">
          <div className={styles.bannerContent}>
            <svg
              className={styles.bannerIcon}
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
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <div>
              <span className={styles.bannerTitle}>Simulator Alert:</span>{' '}
              <span className={styles.bannerText}>{bannerStatus.text}</span>
            </div>
          </div>
          <button 
            type="button" 
            className={styles.bannerCTA}
            onClick={onViewOffers}
            aria-label={bannerStatus.ctaLabel}
          >
            {bannerStatus.ctaLabel}
          </button>
        </div>
      )}

      {/* Hero cards showing score and projected metrics */}
      <div className={styles.topGrid}>
        <ScoreCard score={simulatedScore} lastUpdated={userData.lastUpdated} />
        <PotentialScoreCard currentScore={currentScore} potentialScore={simulatedScore} />
      </div>

      <div className={styles.bottomGrid}>
        {/* Credit score factors breakdown */}
        <section aria-labelledby="factors-title">
          <div className={styles.sectionHeader}>
            <h3 id="factors-title" className={styles.sectionTitle}>Credit Analysis Breakdown</h3>
          </div>
          <div className={styles.factorsGrid}>
            {factors.map((factor) => (
              <FactorCard key={factor.id} factor={factor} />
            ))}
          </div>
        </section>

        {/* Priority action timeline & simulator checkboxes */}
        <div style={{ height: '100%' }}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Improvement Steps</h3>
          </div>
          <ImprovementPlan
            factors={factors}
            checkedImprovements={checkedImprovements}
            onToggleImprovement={onToggleImprovement}
          />
        </div>
      </div>
    </div>
  );
}
