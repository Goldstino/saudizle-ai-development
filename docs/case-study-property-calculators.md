# Case Study: Building Saudi Property Cost Calculators

## Project

**Saudizle – Saudi Expat Resources**  
**Page:** Saudi Property Costs & Calculators  
**Live page:** https://www.saudizle.com/property/saudi-property-calculators.html

## 1. Background

Understanding the cost of purchasing property in Saudi Arabia can be difficult, particularly for expatriates who may be unfamiliar with the local property transaction process, taxes, financing arrangements and ownership requirements.

The aim of this project was to bring several practical calculations and supporting explanations together in one accessible resource.

Rather than presenting a basic mortgage calculator, the page combines purchase-cost estimates, mortgage repayment calculations, a simplified rent-versus-buy comparison and explanatory guidance about Saudi property transaction costs.

The work forms part of Saudizle's wider Saudi property information section.

## 2. What the page provides

### A. Property purchase cost and mortgage calculator

The first interactive calculator allows visitors to enter:

- Agreed property purchase price
- Down-payment percentage
- Agreed brokerage fee
- Mortgage tenure
- Annual profit rate / APR

It then estimates:

- Cash required at completion
- Taxes, registration and other estimated fees
- Mortgage amount
- Monthly mortgage instalment
- Indicative salary based on a 55% debt-burden assumption

The calculation includes the standard 5% Real Estate Transaction Tax (RETT), brokerage with VAT, indicative lender administration charges, valuation and an optional inspection allowance.

The page also explains that a separate 2% REGA disposition fee may apply in certain circumstances. It is not automatically treated as a standard buyer purchase surcharge.

### B. Simplified rent-versus-buy illustration

The second calculator compares estimated cumulative rental expenditure with a simplified estimate of certain property acquisition and ownership costs.

Visitors can enter:

- Current annual rent
- Comparable property purchase price
- Planned length of stay in Saudi Arabia

The model uses disclosed assumptions, including 3% annual rental escalation, 70% financing, a 5.75% annual financing rate, 20-year amortisation and annual owners' association charges of 0.8%.

The result is presented as an illustration rather than a definitive financial recommendation or a complete break-even calculation.

The page explicitly identifies important exclusions, including property appreciation, maintenance, resale costs, the opportunity cost of the deposit and any separately triggered REGA disposition fee.

### C. Supporting information

The calculators are supported by explanatory content covering:

- Saudi property closing and ownership costs
- Transaction taxes and fees
- Frequently asked questions
- Calculation assumptions
- Official references and important checks
- Links to related Saudizle property resources

This supporting information is intended to help visitors understand the figures rather than simply receive a numerical result.

## 3. Technical implementation

The supplied implementation uses standard web technologies:

- **HTML:** Page structure, form fields, labels, explanatory content, tables and navigation.
- **CSS:** Responsive layouts, calculator components, property-specific styling and site-wide consistency.
- **JavaScript:** Client-side calculations and dynamic result updates.
- **Schema.org structured data:** Structured information embedded in the page.
- **Accessibility features:** Semantic sections, labelled inputs, status announcements and keyboard-focus styling.

The calculation logic is embedded in the HTML and runs in the visitor's browser. The supplied implementation does not require a dedicated server-side calculation service.

### Styling architecture

The supplied CSS files include:

- `saudizle-calculator.css`
- `saudizle-property-enhance.css`
- `sz-property-enhancements-b94adf.css`
- `sz-site-consistency-v14-d57983.css`

These provide shared calculator styling, property-specific refinements and wider site consistency.

The page also references additional stylesheets that were not included in the supplied review files. A complete visual and stylesheet-cascade audit therefore remains outstanding.

## 4. Development approach

The project follows a human-led, AI-assisted development approach.

The process involves:

1. Identifying a practical information gap affecting Saudi residents and prospective property buyers.
2. Defining the calculations and information that would make the page useful.
3. Researching the relevant transaction concepts and identifying assumptions that need to be disclosed.
4. Using AI assistance to support HTML, CSS and JavaScript development.
5. Reviewing the generated implementation and checking the calculation logic.
6. Testing the page and refining the layout, explanations and user experience.
7. Publishing the page as part of the wider Saudizle platform.

AI assistance supports implementation and problem-solving; it does not replace human judgement, source checking or responsibility for the published material.

## 5. Technical observations and improvement opportunities

The review of the supplied HTML, JavaScript and CSS identified several items for further attention.

### Down-payment validation

The HTML input specifies a minimum down payment of 30%, whereas the JavaScript calculation permits values below that threshold.

The intended rule should be clarified and made consistent across the input validation and calculation logic. The 30% figure should not be presented as a universal financing requirement.

### Rent-versus-buy model limitations

The comparison is deliberately simplified. It does not currently account for property appreciation, maintenance, resale costs or the opportunity cost of the initial deposit.

These limitations are disclosed on the page. Future versions could offer additional assumptions or a more comprehensive ownership-cost model, provided the added complexity can be explained clearly.

### Dormant eligibility logic

The supplied JavaScript contains an eligibility-triage routine that expects status, location and purpose input elements. Those elements are not present in the supplied HTML.

This should be reviewed before the routine is treated as an active feature. It may be removed if no longer required or connected to a properly designed interface if the functionality is intended to be developed.

### CSS maintainability

The supplied site-consistency stylesheet contains extensive use of `!important` declarations. Although this can be useful when resolving legacy style conflicts, reducing reliance on it over time could make future styling changes easier to maintain.

### Further validation

The next review should include testing a range of property prices, deposit levels, mortgage rates and holding periods, as well as checking mobile layouts and the complete stylesheet cascade.

These are improvement opportunities identified from the supplied source files, not claims that every item is currently causing a problem for visitors.

## 6. Future development

Potential improvements include:

- More comprehensive rent-versus-buy modelling.
- Clearer validation and explanations for financing assumptions.
- Additional scenario comparisons.
- Improved calculation test coverage.
- Further accessibility and responsive-layout checks.
- Better separation of calculation logic from page presentation.

Any new functionality should remain understandable to visitors and should clearly distinguish estimates from official fees, lender decisions or legal requirements.

## 7. Project principles

This work reflects several principles used in the wider Saudizle project:

- Solve a real information problem rather than build a feature simply for its own sake.
- Make assumptions visible.
- Prefer practical tools that visitors can use without creating an account.
- Keep the technical implementation maintainable.
- Use AI as a development assistant, with human review and accountability.
- Avoid presenting illustrative calculations as legal, tax or financial advice.

## 8. Disclaimer

The calculators are general informational tools. Their outputs are estimates based on user inputs and stated assumptions. Actual property transaction costs, ownership permissions, financing eligibility, lender charges and contractual responsibilities may differ.

Visitors should confirm applicable requirements with the relevant Saudi authorities, licensed lenders and qualified professionals before making a property purchase or financing decision.

---

*This case study documents the supplied Saudizle page and source files. It does not claim that every proposed improvement has been implemented or that the full website has undergone a complete technical audit.*
