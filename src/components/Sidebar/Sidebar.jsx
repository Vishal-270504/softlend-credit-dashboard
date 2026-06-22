import React from 'react';
import styles from './Sidebar.module.css';
import { getScoreColor, getScoreCategory, getScoreBgColor } from '../../utils/scoreHelpers';

export default function Sidebar({ activePage, setActivePage, userScore, userName }) {
  const scoreColor = getScoreColor(userScore);
  const scoreCategory = getScoreCategory(userScore);
  const scoreBgColor = getScoreBgColor(userScore);

  return (
    <aside className={styles.sidebar} aria-label="Sidebar Navigation">
      <div>
        <div className={styles.logoContainer}>
          <div className={styles.logoIcon}>S</div>
          <span className={styles.logoText}>Softlend</span>
        </div>

        <nav className={styles.nav}>
          <button
            type="button"
            className={`${styles.navLink} ${activePage === 'dashboard' ? styles.activeNavLink : ''}`}
            onClick={() => setActivePage('dashboard')}
            aria-current={activePage === 'dashboard' ? 'page' : undefined}
          >
            <svg
              className={styles.navIcon}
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
                d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z"
              />
            </svg>
            Dashboard
          </button>

          <button
            type="button"
            className={`${styles.navLink} ${activePage === 'offers' ? styles.activeNavLink : ''}`}
            onClick={() => setActivePage('offers')}
            aria-current={activePage === 'offers' ? 'page' : undefined}
          >
            <svg
              className={styles.navIcon}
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
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Offers
          </button>
        </nav>
      </div>

      <div className={styles.footer}>
        <div className={styles.scoreBadgeContainer}>
          <div className={styles.profileInfo}>
            <span className={styles.scoreBadgeLabel}>Credit Score</span>
            <span className={styles.profileRole}>{scoreCategory.label}</span>
          </div>
          <span
            className={styles.scoreBadgeValue}
            style={{ color: scoreColor, backgroundColor: scoreBgColor }}
          >
            {userScore}
          </span>
        </div>

        <div className={styles.profile}>
          <div className={styles.avatar} aria-hidden="true">
            {userName ? userName.split(' ').map((n) => n[0]).join('') : 'U'}
          </div>
          <div className={styles.profileInfo}>
            <span className={styles.profileName}>{userName || 'User'}</span>
            <span className={styles.profileRole}>Premium Member</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
