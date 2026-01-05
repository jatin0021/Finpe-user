import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  LayoutGrid,
  Wallet,
  ArrowLeftRight,
  ArrowDownToLine,
  ArrowUpToLine,
  List,
  FileText,
  Settings,
  HelpCircle,
  MessageSquare,
  X, Search, Check, LogOut, Plus,
  ChevronDown,
  Store,
  Send,
  Receipt,
  Code
} from "lucide-react";

const SidebarItem = ({ icon: Icon, label, active, to }) => {
  return (
    <Link to={to}>
      <div
        className={`flex items-center justify-between h-[42px] px-4 rounded-xl cursor-pointer text-sm font-semibold transition-all select-none border
          ${
            active
              ? "bg-green-50 text-green-700 border-green-600"
              : "text-gray-700 hover:bg-gray-100 border-transparent"
          }
        `}
      >
        <div className="flex items-center gap-3">
          {Icon && <Icon className="w-6 h-6" />}
          {label}
        </div>
      </div>
    </Link>
  );
};

// Reusable Dropdown Component
const SidebarDropdown = ({ icon: Icon, label, active, isOpen, onToggle, children }) => {
  return (
    <div className="relative">
      {/* Header */}
      <div
        className={`relative z-20 flex items-center justify-between h-[42px] px-4 rounded-xl cursor-pointer text-sm font-semibold transition-all select-none border
          ${isOpen || active ? 'bg-green-50 text-green-700 border-green-600' : 'text-gray-700 hover:bg-gray-100 border-transparent'}
        `}
        onClick={onToggle}
      >
        <div className="flex items-center gap-3">
          {Icon && <Icon className="w-6 h-6" />}
          {label}
        </div>
        <ChevronDown
          className={`w-[18px] h-[18px] transition-transform text-gray-400 ${
            isOpen ? "rotate-[-180deg]" : "rotate-[-90deg]"
          }`}
        />
      </div>

      {/* Body / Subitems */}
      {isOpen && (
        <div className="relative z-10 -mt-3 pt-5 pb-2 rounded-b-xl bg-gray-50 space-y-1">
          {children}
        </div>
      )}
    </div>
  );
};

const SubItem = ({ label, to, active }) => {
  return (
    <Link to={to} className="block w-full">
      <div className={`flex items-center w-full px-4 py-2 rounded-xl cursor-pointer text-sm font-medium transition-all text-left border
        ${active ? 'bg-green-50 text-green-700 border-green-600' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100 border-transparent'}
      `}>
        <span className="pl-9">{label}</span>
      </div>
    </Link>
  );
};

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState(null);
  const [businessName, setBusinessName] = useState(null);
  const [allBusinesses, setAllBusinesses] = useState([]);
  const [accountSelectOpen, setAccountSelectOpen] = useState(false);

  // Path definitions for auto-expanding functionality
  const balancePaths = ['/account', '/convert', '/withdrawals', '/deposits', '/transactions', '/statements', '/exness-terminal', '/performance', '/history-of-orders'];
  const salesPaths = ['/orders', '/submitted-refunds'];
  const payoutsPaths = ['/send-payment', '/batch-payouts', '/beneficiaries', '/outgoing-payments'];
  const billingPaths = ['/create-invoice', '/invoice-history'];

  // Auto-expand menu based on current path
  useEffect(() => {
    if (balancePaths.includes(location.pathname)) setActiveMenu('balance');
    else if (salesPaths.includes(location.pathname)) setActiveMenu('sales');
    else if (payoutsPaths.includes(location.pathname)) setActiveMenu('payouts');
    else if (billingPaths.includes(location.pathname)) setActiveMenu('billing');
    // We intentionally don't close the menu if the user navigates elsewhere, or we could:
    // else setActiveMenu(null);
  }, [location.pathname]);

  const toggleMenu = (menu) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  useEffect(() => {
    const checkBusinessData = () => {
      const storedName = localStorage.getItem("businessName");
      const storedList = JSON.parse(localStorage.getItem("allBusinesses") || "[]");
      
      setBusinessName(storedName);
      setAllBusinesses(storedList);
    };

    checkBusinessData();
    window.addEventListener("businessUpdated", checkBusinessData);
    return () => window.removeEventListener("businessUpdated", checkBusinessData);
  }, []);

  const handleSwitchToPersonal = () => {
    localStorage.removeItem("businessName");
    window.dispatchEvent(new Event("businessUpdated"));
    setBusinessName(null);
    setAccountSelectOpen(false);
    navigate("/");
  };

  const handleSwitchToBusiness = (name) => {
    localStorage.setItem("businessName", name);
    window.dispatchEvent(new Event("businessUpdated"));
    setBusinessName(name);
    setAccountSelectOpen(false);
    navigate("/");
  };

  return (
    <aside className="w-60 h-screen bg-white flex flex-col fixed left-0 top-0 z-10 border-r border-gray-100">
      
      {/* ================= LOGO / HEADER ================= */}
      <div className="p-4 pb-2">
        <div className="flex flex-col items-center justify-center gap-2 mb-6">
          <span className="text-xs text-gray-500">{businessName ? "Business" : "Personal"}</span>
          <div className="flex items-center gap-2">
            {businessName ? (
               <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">FP</div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">FP</div>
            )}
            <span className="font-semibold text-gray-900 text-xl tracking-tight">FinPE</span>
          </div>
        </div>

        {/* ================= ACCOUNT SELECT ================= */}
        <div className="relative">
          <div 
            className="flex items-center justify-between border border-gray-200 hover:border-green-300 transition-colors px-2 h-[42px] rounded-xl cursor-pointer bg-white group"
            onClick={() => setAccountSelectOpen(!accountSelectOpen)}
          >
            <div className="flex items-center gap-3 overflow-hidden">
               {businessName ? (
                  <div className="w-7 h-7 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-xs shrink-0">
                    {businessName.charAt(0).toUpperCase()}
                  </div>
               ) : (
                 <div className="w-7 h-7 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center font-bold text-xs shrink-0 group-hover:bg-gray-200 transition-colors">P</div>
               )}
              <span className="text-sm font-medium text-gray-700 truncate group-hover:text-gray-900">
                {businessName || "xajs6787@gavro..."}
              </span>
            </div>
            <ChevronDown className="w-[18px] h-[18px] text-gray-400 group-hover:text-gray-600" />
          </div>

          {/* Account Dropdown */}
          {accountSelectOpen && (
             <div className="absolute top-full left-0 w-72 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 mt-2 p-3">
                <div className="relative mb-4">
                  <input type="text" placeholder="Search" className="w-full pl-4 pr-10 py-2.5 text-sm border border-green-100 rounded-lg focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 placeholder-gray-400"/>
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
                <div className="mb-4">
                  <h3 className="text-xs font-semibold text-gray-500 mb-2 ml-1">Personal</h3>
                  <div onClick={handleSwitchToPersonal} className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition-colors border ${!businessName ? "bg-green-50 border-green-200" : "border-gray-200 hover:bg-gray-50"}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs font-bold">P</div>
                      <span className="text-sm font-medium text-gray-700">xajs6787@gavro...</span>
                    </div>
                    {!businessName && <Check className="w-4 h-4 text-green-600" />}
                  </div>
                </div>
                <div className="mb-4">
                  <h3 className="text-xs font-semibold text-gray-500 mb-2 ml-1">Business</h3>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {allBusinesses.length > 0 ? (
                      allBusinesses.map((biz, index) => {
                        const isActive = biz === businessName;
                        return (
                          <div key={index} onClick={() => handleSwitchToBusiness(biz)} className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition-colors border ${isActive ? "bg-green-50 border-green-200" : "border-gray-200 hover:bg-gray-50"}`}>
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold">{biz.charAt(0).toUpperCase()}</div>
                              <span className="text-sm font-medium text-gray-700">{biz}</span>
                            </div>
                            {isActive && <Check className="w-4 h-4 text-green-600" />}
                          </div>
                        );
                      })
                    ) : (
                      <div className="p-2 text-sm text-gray-400 italic">No businesses found</div>
                    )}
                  </div>
                </div>
                <div className="space-y-2 pt-2">
                  <button onClick={() => { setAccountSelectOpen(false); navigate("/business-details"); }} className="w-full py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors">Create new business</button>
                  <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors"><LogOut className="w-4 h-4" /> Sign out</button>
                </div>
             </div>
          )}
        </div>
      </div>

      {/* ================= MAIN NAV ================= */}
      <nav className="flex-1 overflow-y-auto px-2 space-y-2 [&::-webkit-scrollbar]:w-[4px] [&::-webkit-scrollbar-thumb]:bg-gray-200 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
        <SidebarItem icon={LayoutGrid} label="Home" to="/" active={location.pathname === '/'} />

        {/* Balance */}
        <SidebarDropdown 
          icon={Wallet} 
          label="Balance" 
          active={balancePaths.includes(location.pathname)} 
          isOpen={activeMenu === 'balance'}
          onToggle={() => toggleMenu('balance')}
        >
          <SubItem label="Accounts" to="/account" active={location.pathname === '/account'} />
          <SubItem label="Convert" to="/convert" active={location.pathname === '/convert'} />
          <SubItem label="Withdrawals" to="/withdrawals" active={location.pathname === '/withdrawals'} />
          <SubItem label="Deposits" to="/deposits" active={location.pathname === '/deposits'} />
          <SubItem label="Transactions" to="/transactions" active={location.pathname === '/transactions'} />
          <SubItem label="Statements" to="/statements" active={location.pathname === '/statements'} />
        </SidebarDropdown>

        {businessName && (
          <>
            {/* Sales */}
            <SidebarDropdown 
              icon={Store} 
              label="Sales" 
              active={salesPaths.includes(location.pathname)} 
              isOpen={activeMenu === 'sales'}
              onToggle={() => toggleMenu('sales')}
            >
              <SubItem label="Orders" to="/orders" active={location.pathname === '/orders'} />
              <SubItem label="Submitted refunds" to="/submitted-refunds" active={location.pathname === '/submitted-refunds'} />
            </SidebarDropdown>

            {/* Payouts */}
            <SidebarDropdown 
              icon={Send} 
              label="Payouts" 
              active={payoutsPaths.includes(location.pathname)} 
              isOpen={activeMenu === 'payouts'}
              onToggle={() => toggleMenu('payouts')}
            >
              <SubItem label="Send payment" to="/send-payment" active={location.pathname === '/send-payment'} />
              <SubItem label="Batch payouts" to="/batch-payouts" active={location.pathname === '/batch-payouts'} />
              <SubItem label="Beneficiaries" to="/beneficiaries" active={location.pathname === '/beneficiaries'} />
              <SubItem label="Outgoing payments" to="/outgoing-payments" active={location.pathname === '/outgoing-payments'} />
            </SidebarDropdown>

            {/* Billing */}
            <SidebarDropdown 
              icon={Receipt} 
              label="Billing" 
              active={billingPaths.includes(location.pathname)} 
              isOpen={activeMenu === 'billing'}
              onToggle={() => toggleMenu('billing')}
            >
              <SubItem label="Create invoice" to="/create-invoice" active={location.pathname === '/create-invoice'} />
              <SubItem label="Invoice history" to="/invoice-history" active={location.pathname === '/invoice-history'} />
            </SidebarDropdown>

            <SidebarItem icon={Code} label="Integrations" to="/merchant-tools" active={location.pathname === '/merchant-tools'} />
          </>
        )}
        
        <SidebarItem icon={Settings} label="Account settings" to="/settings" active={location.pathname === '/settings'} />
        <SidebarItem icon={HelpCircle} label="Help" to="/help" active={location.pathname === '/help'} />
        
        {/* Divider */}
        <div className="px-2">
           <hr className="border-t-0 h-px w-full bg-gray-200 my-2" />
        </div>
        
        <SidebarItem icon={MessageSquare} label="Send feedback" to="/send-feedback" active={location.pathname === '/send-feedback'} />
        
      </nav>
      
    </aside>
  );
};

export default Sidebar;
