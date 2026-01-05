# Walkthrough - UI Color Refactor

The goal of this refactor was to unify the application's color scheme by replacing purple/indigo/blue tones with a green palette and ensuring all interactive elements have a pointer cursor.

## Color Updates

We meticulously went through the pages and components to swap color classes.

### 1. Unified Green Theme
All primary actions, active states, and focus rings now use the `green` color scale (e.g., `bg-green-600`, `text-green-700`, `border-green-500`, `focus:ring-green-500`).

**Example transformation (InvoiceHistory.jsx):**
```jsx
// Before
<button className="... bg-purple-600 hover:bg-purple-700 ...">
  Request
</button>

// After
<button className="... bg-green-600 hover:bg-green-700 ...">
  Request
</button>
```

### 2. Interactive Elements
We visually reinforced interactive elements by adding the `cursor-pointer` utility class. This ensures that users always get the correct visual feedback when hovering over buttons, dropdown triggers, and clickable cards.

**Example (Orders.jsx):**
```jsx
// Before
<div onClick={...} className="... border-gray-200 ...">

// After
<div onClick={...} className="... border-gray-200 cursor-pointer ...">
```

## Modified Files

### Core Pages
- **Home**: `Home.jsx`, `Verification.jsx`, `BusinessDetails.jsx`
- **Billing**: `InvoiceHistory.jsx`, `CreateInvoice.jsx`
- **Payouts**: `SendPayment.jsx`, `OutgoingPayments.jsx`, `Beneficiaries.jsx`, `BatchPayouts.jsx`
- **Sales**: `Orders.jsx`, `SubmittedRefunds.jsx`
- **Integrations**: `Integrations.jsx`, `SetupWebsitePayment.jsx`
- **Trading/Balance**: `MyAccount.jsx`, `Convert.jsx`

### Components
- `ExportConfirmationModal.jsx`

## Verification
A final grep search confirmed that no `purple`, `indigo`, or `blue` utility classes remain in the refined pages for the targeted UI elements (excluding specific brand colors where appropriate, like generic "USDC" blue if left intentional, though mostly replaced for UI consistency).
