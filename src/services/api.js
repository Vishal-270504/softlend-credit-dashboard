import mockData from '../data/data.json';

/**
 * Service to simulate API requests with simulated latency and error rates.
 */
export const api = {
  /**
   * Fetches user credit profile and loan offers.
   * Supports simulation of success, loading state, and optional errors for demo purposes.
   * @param {boolean} simulateError - Set to true to force a mock API error.
   * @returns {Promise<Object>} The fetched data.
   */
  fetchCreditData: (simulateError = false) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (simulateError) {
          reject(new Error('Failed to synchronize credit profile. Connection timeout.'));
        } else {
          resolve(JSON.parse(JSON.stringify(mockData)));
        }
      }, 1000); // 1 second simulated network latency
    });
  }
};
