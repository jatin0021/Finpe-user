import React, { useState, useRef, useEffect } from 'react';
import { 
  Plus, 
  ChevronDown,
  ChevronFirst, 
  ChevronLeft, 
  ChevronRight, 
  ChevronLast,
  PackageOpen,
  X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FilterButton = ({ label, onClick, active }) => (
  <button 
    onClick={onClick}
    className={`flex items-center gap-2 h-[42px] px-4 bg-white border rounded-xl text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer
      ${active ? 'border-green-500 text-green-700 bg-green-50' : 'border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'}
    `}
  >
    {label}
    <ChevronDown className={`w-4 h-4 transition-transform ${active ? 'text-green-500 rotate-180' : 'text-gray-500'}`} />
  </button>
);

const PaginationButton = ({ icon: Icon, disabled }) => (
  <button 
    disabled={disabled}
    className={`w-10 h-[42px] flex items-center justify-center bg-white border border-gray-200 rounded-xl transition-colors
      ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50 hover:border-gray-300 cursor-pointer'}
    `}
  >
    <Icon className="w-4 h-4 text-gray-600" />
  </button>
);

const DateFilterDropdown = () => {
  return (
    <div className="absolute top-full left-0 mt-2 w-[320px] bg-white border border-gray-200 rounded-2xl shadow-xl z-50 p-5">
      <div className="flex items-center justify-between gap-2 mb-6">
        <button className="flex-1 py-2 text-sm font-semibold border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">30 Days</button>
        <button className="flex-1 py-2 text-sm font-semibold border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer">7 days</button>
        <button className="flex-1 py-2 text-sm font-semibold bg-green-50 border border-green-200 rounded-lg text-green-700 transition-colors cursor-pointer">All time</button>
      </div>
      <div className="flex items-center justify-between mb-4 px-1">
        <span className="font-semibold text-gray-900">January 2026</span>
        <div className="flex gap-1">
           <button className="p-1 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"><ChevronLeft className="w-5 h-5 text-gray-500" /></button>
           <button className="p-1 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"><ChevronRight className="w-5 h-5 text-gray-900" /></button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-y-2 gap-x-1 text-center mb-2">
         {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(day => (
           <div key={day} className="text-xs font-medium text-gray-400">{day}</div>
         ))}
         <div /><div /><div />
         {[
           1, 2, 3, 4, 
           5, 6, 7, 8, 9, 10, 11,
           12, 13, 14, 15, 16, 17, 18,
           19, 20, 21, 22, 23, 24, 25,
           26, 27, 28, 29, 30, 31
         ].map(date => (
           <div 
             key={date}
             className={`h-9 w-9 flex items-center justify-center rounded-full text-sm font-medium cursor-pointer transition-colors
               ${date === 5 
                 ? 'bg-green-100 text-green-700 font-semibold' 
                 : 'text-gray-900 hover:bg-gray-100'
               }
             `}
           >
             {date}
           </div>
         ))}
      </div>
    </div>
  );
};

const StatusFilterDropdown = () => {
    const statuses = ["Pending", "Canceled", "Expired", "Completed"];
    const [selected, setSelected] = useState([]);
  
    const toggleStatus = (status) => {
      setSelected(prev => 
        prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
      );
    };
  
    return (
      <div className="absolute top-full left-0 mt-2 w-[340px] bg-white border border-gray-200 rounded-2xl shadow-xl z-50 p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Status</h3>
          <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors cursor-pointer">
            Reset <X className="w-4 h-4" />
          </button>
        </div>
  
        <div className="grid grid-cols-2 gap-3">
          {statuses.map(status => (
            <div 
              key={status}
              onClick={() => toggleStatus(status)}
              className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors h-[72px]"
            >
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors shrink-0
                ${selected.includes(status) ? 'border-green-600' : 'border-gray-300'}
              `}>
                {selected.includes(status) && <div className="w-2.5 h-2.5 bg-green-600 rounded-full" />}
              </div>
              <span className="text-sm font-medium text-gray-900">{status}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

const InvoiceHistory = () => {
  const navigate = useNavigate();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <div className="p-6 max-w-[1400px] mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Requests</h1>
        <button 
          onClick={() => navigate('/create-invoice')}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          Request
        </button>
      </div>

      {/* Main Content Card (Table Area) */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm min-h-[600px] flex flex-col">
        
        {/* Filters */}
        <div className="flex flex-col gap-4 mb-6" ref={dropdownRef}>
            <div className="flex items-center gap-2">
                
                {/* Date Dropdown */}
                <div className="relative">
                    <FilterButton 
                        label="Date range" 
                        active={activeDropdown === 'Date range'} 
                        onClick={() => toggleDropdown('Date range')} 
                    />
                    {activeDropdown === 'Date range' && <DateFilterDropdown />}
                </div>

                {/* Status Dropdown */}
                <div className="relative">
                    <FilterButton 
                        label="Status" 
                        active={activeDropdown === 'Status'} 
                        onClick={() => toggleDropdown('Status')} 
                    />
                    {activeDropdown === 'Status' && <StatusFilterDropdown />}
                </div>

            </div>
            
            <input 
                type="text" 
                placeholder="Search by order ID, title..."
                className="w-full h-10 px-4 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-500 transition-colors"
            />
        </div>

        {/* Empty State */}
        <div className="flex flex-col items-center justify-center flex-1 text-center border-b border-gray-100 min-h-[300px] bg-slate-50/50 rounded-lg mb-6">
           {/* Placeholder Illustration */}
           <div className="relative w-[180px] h-[180px] bg-gray-100/50 rounded-full flex items-center justify-center mb-6">
             <PackageOpen className="w-24 h-24 text-gray-300" strokeWidth={1} />
           </div>
           
           <h2 className="text-lg font-semibold text-gray-900 mb-1">No results found</h2>
           <p className="text-gray-500 text-sm">No results found.</p>
        </div>

        {/* Pagination Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 pt-2">
          
          {/* Items per page */}
          <div className="flex items-center gap-3">
             <span className="text-sm text-gray-600">Items per page</span>
             <div className="relative group">
                <select className="appearance-none h-10 w-[80px] pl-4 pr-8 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 font-medium focus:outline-none focus:border-green-500 cursor-pointer">
                  <option>20</option>
                  <option>50</option>
                  <option>100</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
             </div>
          </div>

          {/* Page Info */}
          <span className="text-sm text-gray-600">Page 1/0</span>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2">
             <PaginationButton icon={ChevronFirst} disabled />
             <PaginationButton icon={ChevronLeft} disabled />
             <PaginationButton icon={ChevronRight} disabled />
             <PaginationButton icon={ChevronLast} disabled />
          </div>

        </div>

      </div>
    </div>
  );
};

export default InvoiceHistory;
