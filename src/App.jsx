import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import ExnessTerminal from './pages/Trading/ExnessTerminal'
import Performance from './pages/Trading/Performance'
import HistoryOfOrders from './pages/Trading/HistoryOfOrders'
import Home from './pages/Home/Home'
import BusinessDetails from './pages/Home/BusinessDetails'
import Verification from './pages/Home/Verification'
import Account from './pages/Balance/Account/Account' // Original: Account
import Convert from './pages/Balance/Convert/Convert'
import Withdrawal from './pages/Balance/Withdrawals/Withdrawal' // Original: Withdrawal
import Deposit from './pages/Balance/Deposit/Deposit' // Original: Deposit
import Transaction from './pages/Balance/Transaction/Transaction' // Original: Transaction
import Statement from './pages/Balance/Statements/Statement' // Original: Statement
import Settings from './pages/Balance/Settings/Settings'
import Security from './pages/Balance/Settings/Security'
import Upload from './pages/Balance/Settings/Upload'
import Download from './pages/Balance/Settings/Download'
import VerificationSettings from './pages/Balance/Settings/Verification'
import Personal from './pages/Balance/Settings/Personal'
import Address from './pages/Balance/Settings/Address'
import Services from './pages/Balance/Settings/Services'
import Financial from './pages/Balance/Settings/Financial'
import Documents from './pages/Balance/Settings/Documents'
import Live from './pages/Balance/Settings/Live'
import Help from './pages/Help/Help'
import SendFeedback from './pages/Feedback/SendFeedback'

// Sales Pages
import Orders from './pages/Sales/Orders/Orders'
import SubmittedRefunds from './pages/Sales/SubmittedRefunds/SubmittedRefunds'

// Payouts Pages
import SendPayment from './pages/Payouts/SendPayment/SendPayment'
import BatchPayouts from './pages/Payouts/BatchPayouts/BatchPayouts'
import Beneficiaries from './pages/Payouts/Beneficiaries/Beneficiaries'
import OutgoingPayments from './pages/Payouts/OutgoingPayments/OutgoingPayments'

// Billing Pages
import CreateInvoice from './pages/Billing/CreateInvoice/CreateInvoice'
import InvoiceHistory from './pages/Billing/InvoiceHistory/InvoiceHistory'
import Integrations from './pages/Integrations/Integrations'
import SetupWebsitePayment from './pages/Integrations/SetupWebsitePayment'

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

const AppContent = () => {
  const location = useLocation();
  const hideSidebar = location.pathname === '/send-feedback';

  return (
    <>
      {!hideSidebar && <Sidebar />}
      <main className={`${hideSidebar ? 'ml-0' : 'ml-60'} overflow-y-auto h-screen bg-gray-50`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/account" element={<Account />} />
          <Route path="/convert" element={<Convert />} />
          <Route path="/withdrawals" element={<Withdrawal />} />
          <Route path="/deposits" element={<Deposit />} />
          <Route path="/transactions" element={<Transaction />} />
          <Route path="/statements" element={<Statement />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/settings/security" element={<Security />} />
          <Route path="/settings/upload" element={<Upload />} />
          <Route path="/settings/download" element={<Download />} />
          <Route path="/settings/verification" element={<VerificationSettings />} />
          <Route path="/settings/personal" element={<Personal />} />
          <Route path="/settings/address" element={<Address />} />
          <Route path="/settings/services" element={<Services />} />
          <Route path="/settings/financial" element={<Financial />} />
          <Route path="/settings/documents" element={<Documents />} />
          <Route path="/settings/live" element={<Live />} />
          <Route path="/help" element={<Help />} />
          <Route path="/send-feedback" element={<SendFeedback />} />
          <Route path="/exness-terminal" element={<ExnessTerminal />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/history-of-orders" element={<HistoryOfOrders />} />
          <Route path="/business-details" element={<BusinessDetails />} />
          <Route path="/verification" element={<Verification />} />
          
          {/* Sales Routes */}
          <Route path="/orders" element={<Orders />} />
          <Route path="/submitted-refunds" element={<SubmittedRefunds />} />

          {/* Payouts Routes */}
          <Route path="/send-payment" element={<SendPayment />} />
          <Route path="/batch-payouts" element={<BatchPayouts />} />
          <Route path="/beneficiaries" element={<Beneficiaries />} />
          <Route path="/outgoing-payments" element={<OutgoingPayments />} />

          {/* Billing Routes */}
          <Route path="/create-invoice" element={<CreateInvoice />} />
          <Route path="/invoice-history" element={<InvoiceHistory />} />

           {/* Integrations */}
           <Route path="/merchant-tools" element={<Integrations />} />
           <Route path="/merchant-tools/setup-website-payment" element={<SetupWebsitePayment />} />
        </Routes>
      </main>
    </>
  )
}

export default App