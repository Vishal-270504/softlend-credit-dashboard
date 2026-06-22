import React from 'react';
import styles from './Navbar.module.css';
import { getScoreColor, getScoreCategory, getScoreBgColor } from '../../utils/scoreHelpers';

export default function Navbar({ userName, lastUpdated, userScore, onToggleSidebar, theme, onToggleTheme }) {
  const scoreColor = getScoreColor(userScore);
  const scoreCategory = getScoreCategory(userScore);
  const scoreBgColor = getScoreBgColor(userScore);

  return (
    <header className={styles.navbar}>
      <div className={styles.leftSection}>
        <button
          type="button"
          className={styles.hamburger}
          onClick={onToggleSidebar}
          aria-label="Toggle Navigation Sidebar"
        >
          <svg
            className={styles.hamburgerIcon}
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
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>

        <div className={styles.greetingContainer}>
          <h1 className={styles.greeting}>Welcome back, {userName || 'User'}</h1>
          <span className={styles.subtitle}>Last updated: {lastUpdated}</span>
        </div>
      </div>

      <div className={styles.rightSection}>
        <button
          type="button"
          className={styles.themeToggleBtn}
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? (
            <svg
              className={styles.themeIcon}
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
                d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"
              />
            </svg>
          ) : (
            <svg
              className={styles.themeIcon}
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
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
              />
            </svg>
          )}
        </button>

        <div
          className={styles.badge}
          style={{ color: scoreColor, backgroundColor: scoreBgColor }}
        >
          <span className={styles.badgeDot} style={{ backgroundColor: scoreColor }} />
          {scoreCategory.label} Credit Profile
        </div>
      </div>
    </header>
  );
}
