/**
 * Helpers for managing score-related metrics, categories, and colors.
 */

export const getScoreCategory = (score) => {
  if (score < 650) return { label: 'Poor', key: 'poor' };
  if (score < 750) return { label: 'Fair', key: 'fair' };
  return { label: 'Excellent', key: 'excellent' };
};

export const getScoreColor = (score) => {
  if (score < 650) return '#DC2626'; // Red
  if (score < 750) return '#F59E0B'; // Amber
  return '#16A34A'; // Green
};

export const getScoreBgColor = (score) => {
  if (score < 650) return 'rgba(220, 38, 38, 0.1)';
  if (score < 750) return 'rgba(245, 158, 11, 0.1)';
  return 'rgba(22, 163, 74, 0.1)';
};
