/**
 * Calculates the potential score given the current score and selected improvements.
 * @param {number} currentScore - The starting credit score.
 * @param {Array<Object>} factors - The list of factors with gain points.
 * @param {Set<string>} checkedIds - Set of IDs of checked factors.
 * @returns {number} The calculated potential/simulated score, capped at 900.
 */
export const calculatePotentialScore = (currentScore, factors, checkedIds) => {
  let score = currentScore;
  factors.forEach((factor) => {
    if (checkedIds.has(factor.id)) {
      score += factor.gain;
    }
  });
  return Math.min(score, 900);
};
