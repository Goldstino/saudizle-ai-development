# Testing and Validation – Saudizle

## 1. Purpose

Testing and validation are important parts of the Saudizle development process.

AI-assisted code is not treated as automatically correct. Calculations, input handling, page behaviour and presentation should be reviewed before changes are published.

This document records the intended testing approach and provides an example based on the Saudi Property Calculator.

## 2. Mortgage calculation example

The standalone JavaScript example in `examples/mortgage-calculation.js` calculates an estimated monthly mortgage repayment using:

- Loan principal
- Annual profit rate
- Repayment period

The calculation is adapted from the mortgage logic in the Saudizle property calculator.

### Reference test case

| Input | Value |
|---|---:|
| Loan amount | SAR 1,050,000 |
| Annual rate | 5.75% |
| Repayment period | 20 years |
| Expected monthly payment | Approximately SAR 7,372 |

The expected result is calculated using the monthly repayment formula and rounded to the nearest Saudi Riyal.

## 3. Suggested test scenarios

| Scenario | Expected behaviour |
|---|---|
| Standard mortgage inputs | Returns a positive monthly payment |
| Zero annual rate | Divides the principal equally across all monthly payments |
| Zero loan amount | Returns zero |
| Negative loan amount | Should be rejected or handled safely |
| Zero repayment period | Returns zero |
| Different repayment periods | Longer periods generally reduce the monthly instalment, while increasing the total amount paid |

These are test expectations. They should be executed against the code before being described as completed tests.

## 4. Website-level validation

For interactive Saudizle pages, the review process should also consider:

- Whether all calculator inputs accept valid values.
- Whether invalid or out-of-range values are handled appropriately.
- Whether displayed results update when inputs change.
- Whether calculations match independently checked reference results.
- Whether the page works on desktop and mobile.
- Whether keyboard navigation and input labels are usable.
- Whether links, navigation and related resources work.
- Whether structured data and page metadata are appropriate.

## 5. Human review of AI-assisted changes

AI-generated code and recommendations should be reviewed before publication.

The review should consider:

1. Whether the implementation addresses the original requirement.
2. Whether calculations and assumptions are correct.
3. Whether the code introduces inconsistencies with existing functionality.
4. Whether the change affects other pages or shared stylesheets.
5. Whether the final result works as intended.

## 6. Transparency

This document describes the testing approach and suggested test cases. It does not claim that every test has been executed or that the entire Saudizle website has undergone automated testing.

Test results should be recorded as they are actually performed.
