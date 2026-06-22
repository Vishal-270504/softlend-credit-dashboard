import React, { useState, useMemo, useEffect } from 'react';
import styles from './OffersPage.module.css';
import { useDebounce } from '../../hooks/useDebounce';
import SearchBar from '../../components/SearchBar/SearchBar';
import FilterTabs from '../../components/FilterTabs/FilterTabs';
import OfferCard from '../../components/OfferCard/OfferCard';
import ConfirmationModal from '../../components/ConfirmationModal/ConfirmationModal';
import OfferDetailsDrawer from '../../components/OfferDetailsDrawer/OfferDetailsDrawer';
import EmptyState from '../../components/EmptyState/EmptyState';
import LoadingState from '../../components/LoadingState/LoadingState';
import ErrorState from '../../components/ErrorState/ErrorState';

export default function OffersPage({
  offers,
  currentScore,
  isLoading,
  error,
  onRetry,
  onViewImprovementPlan
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [selectedDetailOffer, setSelectedDetailOffer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Use custom 300ms debounce hook for search query
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  // Filter offers based on search and selected tab filter
  const filteredOffers = useMemo(() => {
    return offers.filter((offer) => {
      // Search lender name (case-insensitive)
      const matchesSearch = offer.lender.toLowerCase().includes(debouncedSearchQuery.toLowerCase());
      
      // Tab filters
      const isUnlocked = currentScore >= offer.minScore;
      if (activeFilter === 'unlocked') {
        return matchesSearch && isUnlocked;
      }
      if (activeFilter === 'locked') {
        return matchesSearch && !isUnlocked;
      }
      return matchesSearch; // 'all'
    });
  }, [offers, debouncedSearchQuery, activeFilter, currentScore]);

  // Check if all offers in the system are locked (without applying active filter/search)
  const allOffersAreLocked = useMemo(() => {
    return offers.length > 0 && offers.every((offer) => currentScore < offer.minScore);
  }, [offers, currentScore]);

  // Handle toast timeout
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage('');
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const handleAcceptOffer = (offer) => {
    setSelectedOffer(offer);
    setIsModalOpen(true);
  };

  const handleConfirmOffer = () => {
    setIsModalOpen(false);
    setToastMessage(`Application submitted successfully to ${selectedOffer.lender}!`);
  };

  if (isLoading) {
    return (
      <div className={styles.pageContainer}>
        <div className={styles.header}>
          <h2 className={styles.title}>Loan Offers</h2>
          <p className={styles.desc}>Fetching available credit matches...</p>
        </div>
        <LoadingState count={3} />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.pageContainer}>
        <ErrorState message={error} onRetry={onRetry} />
      </div>
    );
  }

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <h2 className={styles.title}>Loan Offers</h2>
        <p className={styles.desc}>
          Explore pre-approved and potential loan offers matched to your current credit profile.
        </p>
      </div>

      {/* Search and Filters Section */}
      <div className={styles.controlsRow}>
        <div className={styles.searchWrapper}>
          <SearchBar 
            value={searchQuery} 
            onChange={setSearchQuery} 
            placeholder="Search lender name..." 
          />
        </div>
        <FilterTabs activeFilter={activeFilter} onChange={setActiveFilter} />
      </div>

      {/* Offers Grid & State Handling */}
      {filteredOffers.length > 0 ? (
        <div className={styles.cardsGrid}>
          {filteredOffers.map((offer) => (
            <OfferCard
              key={offer.id}
              offer={offer}
              currentScore={currentScore}
              onAccept={handleAcceptOffer}
              onSelect={setSelectedDetailOffer}
            />
          ))}
        </div>
      ) : (
        // If all offers in the system are locked, or search yielded empty, display empty state
        <EmptyState onCTA={onViewImprovementPlan} />
      )}

      {/* Offer Details Drawer Panel */}
      <OfferDetailsDrawer
        isOpen={!!selectedDetailOffer}
        offer={selectedDetailOffer}
        currentScore={currentScore}
        onClose={() => setSelectedDetailOffer(null)}
        onApply={(offer) => {
          setSelectedDetailOffer(null);
          handleAcceptOffer(offer);
        }}
      />

      {/* Confirmation Modal */}
      <ConfirmationModal
        isOpen={isModalOpen}
        offer={selectedOffer}
        onCancel={() => setIsModalOpen(false)}
        onConfirm={handleConfirmOffer}
      />

      {/* Toast notifications */}
      {toastMessage && (
        <div className={styles.toast} role="status" aria-live="polite">
          <svg
            className={styles.toastIcon}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className={styles.toastText}>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
