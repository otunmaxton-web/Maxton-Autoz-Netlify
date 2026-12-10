/**
 * Standard amortization formula for a fixed-rate loan:
 *   payment = P × r ÷ (1 − (1 + r)^−n)
 * where P is the amount borrowed, r the monthly interest rate and n the number
 * of monthly payments. With a 0% rate the amount is simply divided by n.
 */
export function monthlyPayment(principal: number, annualRatePercent: number, months: number): number {
  if (principal <= 0 || months <= 0) return 0;
  const monthlyRate = annualRatePercent / 100 / 12;
  if (monthlyRate === 0) return principal / months;
  return (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
}
