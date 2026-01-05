Refactor UI Colors and Add Cursor Pointers

This task involved replacing all instances of "violet", "indigo", and "blue" color shades with "green" equivalents across the application to unify the color theme. Additionally, `cursor-pointer` classes were added to interactive elements (buttons, clickable divs) to improve usability.

## Changes Checklist

- [x] **Billing Pages**
    - [x] `src/pages/Billing/InvoiceHistory/InvoiceHistory.jsx`: Updated filter buttons, dropdowns, and main action buttons to green schema.
    - [x] `src/pages/Billing/CreateInvoice/CreateInvoice.jsx`: Updated tabs, input focus states, buttons, and verification illustration to green.

- [x] **Home Pages**
    - [x] `src/pages/Home/Home.jsx`: Updated "Create new business" and "Go to gift cards" buttons.
    - [x] `src/pages/Home/Verification.jsx`: Updated progress bar, steps, and navigation buttons.
    - [x] `src/pages/Home/BusinessDetails.jsx`: Updated input focus states, checkboxes, and buttons.

- [x] **Payouts Pages**
    - [x] `src/pages/Payouts/SendPayment/SendPayment.jsx`: Updated verification and add new buttons.
    - [x] `src/pages/Payouts/OutgoingPayments/OutgoingPayments.jsx`: Updated tabs, send button, and illustration elements.
    - [x] `src/pages/Payouts/Beneficiaries/Beneficiaries.jsx`: Updated icon buttons and verification call-to-action.
    - [x] `src/pages/Payouts/BatchPayouts/BatchPayouts.jsx`: Updated verification button and select focus state.

- [x] **Sales Pages**
    - [x] `src/pages/Sales/SubmittedRefunds/SubmittedRefunds.jsx`: Updated "Previous exports" and "Export" buttons, and the central illustration.
    - [x] `src/pages/Sales/Orders/Orders.jsx`: Updated filter buttons, dropdown active states, pagination, and search input focus.

- [x] **Integration Pages**
    - [x] `src/pages/Integrations/Integrations.jsx`: Updated "Add" buttons on integration cards.
    - [x] `src/pages/Integrations/SetupWebsitePayment.jsx`: Updated solution selection cards, plugin options, steppers, and form inputs.

- [x] **Balance & Trading Pages**
    - [x] `src/pages/Balance/Convert/Convert.jsx`: Added `cursor-pointer` to interactive elements. Green theme was largely present but refined.
    - [x] `src/pages/Trading/MyAccount.jsx`: Replaced blue accents with green (e.g., active steps, links, platform icons) and added `cursor-pointer` to all interactive elements including tabs, banners, and menu items.

- [x] **Components**
    - [x] `src/components/ExportConfirmationModal.jsx`: Updated export button color.

## Verification
- Search for `bg-purple-`, `text-indigo-`, `border-blue-` etc. yielded no results in `src/pages` and `src/components`.
- Interactive elements across the modified files now explicitly include `cursor-pointer`.
