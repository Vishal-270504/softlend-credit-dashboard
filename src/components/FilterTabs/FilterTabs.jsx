import React from 'react';
import styles from './FilterTabs.module.css';

export default function FilterTabs({ activeFilter, onChange }) {
  const tabs = [
    { id: 'all', label: 'All Offers' },
    { id: 'unlocked', label: 'Unlocked' },
    { id: 'locked', label: 'Locked' }
  ];

  return (
    <nav className={styles.segmentedControl} aria-label="Offer filters">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`${styles.tabButton} ${activeFilter === tab.id ? styles.activeTab : ''}`}
          onClick={() => onChange(tab.id)}
          aria-current={activeFilter === tab.id ? 'true' : 'false'}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
