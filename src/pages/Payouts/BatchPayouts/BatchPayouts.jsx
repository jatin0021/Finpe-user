import React from 'react';
import { 
  Info, 
  ChevronDown,
  ChevronFirst, 
  ChevronLeft, 
  ChevronRight, 
  ChevronLast,
  PackageOpen
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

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

const BatchPayouts = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-[920px] mx-auto space-y-6">
      <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Batch payouts</h1>

      {/* Business Verification Banner */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 flex gap-4">
        <Info className="w-6 h-6 text-gray-400 shrink-0" />
        <div className="space-y-4 w-full">
          <div>
            <h3 className="font-semibold text-gray-900">Business verification required</h3>
            <p className="text-gray-500 mt-1">Please submit your business details to proceed.</p>
          </div>
          <button 
            onClick={() => navigate('/verification')}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl text-sm transition-colors cursor-pointer"
          >
            Verify your business
          </button>
        </div>
      </div>

      {/* Main Content Card (Table Area) */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm min-h-[500px] flex flex-col">
        
        {/* Empty State */}
        <div className="flex flex-col items-center justify-center flex-1 text-center border-b border-gray-100 min-h-[300px]">
           {/* Placeholder Illustration */}
           <div className="relative w-[180px] h-[180px] bg-gray-50 rounded-full flex items-center justify-center mb-6">
             <PackageOpen className="w-24 h-24 text-gray-200" strokeWidth={1} />
             {/* Simple decorative particles */}
             <div className="absolute top-10 right-14 w-2 h-2 bg-gray-200 rounded-full" />
             <div className="absolute bottom-12 left-12 w-2 h-2 bg-gray-200 rounded-full" />
             <div className="absolute top-1/2 right-8 w-1.5 h-1.5 bg-gray-300 rounded-full" />
           </div>
           
           <h2 className="text-lg font-semibold text-gray-900 mb-1">No results found</h2>
           <p className="text-gray-500 text-sm">No results found.</p>
        </div>

        {/* Pagination Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 pt-6">
          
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

export default BatchPayouts;
