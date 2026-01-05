import React from 'react';
import { Info, ChevronRight, Clipboard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SendPayment = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-[920px] mx-auto space-y-6">
      <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Send payment</h1>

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

      {/* Contact Section */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
        
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search by name or address" 
            className="w-full h-11 pl-4 pr-24 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-400"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <button className="p-1 hover:bg-gray-100 rounded-lg text-gray-400 transition-colors cursor-pointer">
              <Clipboard className="w-5 h-5" />
            </button>
            <button className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-lg hover:bg-gray-200 transition-colors cursor-pointer">
              Add new
            </button>
          </div>
        </div>
      </div>

      {/* Continue Button */}
      <div className="flex justify-end">
        <button 
          disabled 
          className="flex items-center gap-1 px-4 py-2 bg-gray-100 text-gray-400 font-semibold rounded-xl cursor-not-allowed text-sm"
        >
          Continue
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default SendPayment;
