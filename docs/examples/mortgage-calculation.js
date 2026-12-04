
/*
 * Saudizle – Mortgage Payment Calculation
 *
 * A standalone example adapted from the mortgage
 * calculation used in the Saudi Property Calculator.
 *
 * Inputs:
 *   principal          Loan amount in SAR
 *   annualRatePercent  Annual profit rate as a percentage
 *   years              Repayment period in years
 *
 * Returns:
 *   Estimated monthly repayment in SAR
 */

function calculateMonthlyPayment(principal, annualRatePercent, years) {
  if (principal <= 0 || years <= 0) {
    return 0;
  }

  const monthlyRate = annualRatePercent / 100 / 12;
  const numberOfPayments = years * 12;

  // Handle an interest-free financing scenario.
  if (monthlyRate === 0) {
    return principal / numberOfPayments;
  }

  const growthFactor = Math.pow(
    1 + monthlyRate,
    numberOfPayments
  );

  const monthlyPayment =
    principal *
    (monthlyRate * growthFactor) /
    (growthFactor - 1);

  return monthlyPayment;
}

// Example: SAR 1,050,000 loan, 5.75% annual rate, 20 years.
const examplePayment = calculateMonthlyPayment(
  1050000,
  5.75,
  20
);

console.log(
  "Estimated monthly payment: SAR " +
  Math.round(examplePayment).toLocaleString("en-US")
);
