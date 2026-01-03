// Currency conversion utility
// 1 USD = 83 INR (approximate rate, can be updated)
const USD_TO_INR_RATE = 83

/**
 * Converts USD amount to Indian Rupees
 * @param {number} usdAmount - Amount in USD
 * @returns {number} Amount in INR
 */
export const usdToInr = (usdAmount) => {
  if (!usdAmount || usdAmount <= 0) return 0
  return Math.round(usdAmount * USD_TO_INR_RATE)
}

/**
 * Formats amount in Indian Rupees
 * @param {number} amount - Amount in USD (will be converted to INR)
 * @returns {string} Formatted string with ₹ symbol
 */
export const formatInRupees = (amount) => {
  if (!amount || amount <= 0) return 'Free'
  const inrAmount = usdToInr(amount)
  return `₹${inrAmount.toLocaleString('en-IN')}`
}

