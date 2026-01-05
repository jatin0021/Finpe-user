import React, { useState } from 'react';
import { Send, Euro, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const OutgoingPayments = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('activity');

  return (
    <div className="p-6 max-w-[920px] mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Outgoing payments</h1>
        <button 
          onClick={() => navigate('/send-payment')}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          Send
        </button>
      </div>

      {/* Main Content Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 min-h-[500px] flex flex-col">
        
        {/* Tabs */}
        <div className="bg-gray-50 p-1.5 rounded-xl flex gap-1 mb-8">
          <button 
            onClick={() => setActiveTab('activity')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'activity' 
                ? 'bg-white text-gray-900 shadow-sm border border-gray-200' 
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
            }`}
          >
            Activity
          </button>
          <button 
            onClick={() => setActiveTab('pending')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'pending' 
                ? 'bg-white text-gray-900 shadow-sm border border-gray-200' 
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
            }`}
          >
            Pending approvals
          </button>
        </div>

        {/* Tab Content (Empty State) */}
        <div className="flex-1 flex flex-col items-center justify-center text-center pb-12">
           
           {/* Illustration Placeholder */}
           <div className="relative w-[220px] h-[220px] bg-green-950 rounded-full flex items-center justify-center mb-6 overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-b from-transparent to-green-900/80" />
               
               {/* Decorative Phone/Coin elements */}
               <div className="relative z-10 w-32 h-48 bg-gray-800 rounded-[2rem] border-4 border-gray-600 flex flex-col items-center p-2 transform -rotate-12 translate-y-8 shadow-2xl">
                  <div className="w-12 h-1 bg-gray-700 rounded-full mb-4" />
                  <div className="w-full h-24 bg-white rounded-lg opacity-10 mb-2" />
                  <div className="w-full flex-1 bg-white rounded-lg opacity-10" />
                  <div className="absolute -right-12 top-4 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center border-4 border-green-950 shadow-lg">
                    <Euro className="w-6 h-6 text-white" />
                  </div>
                   <div className="absolute -left-6 top-20 w-16 h-16 bg-green-600 rounded-full flex items-center justify-center border-4 border-green-950 shadow-lg z-20">
                    <Euro className="w-8 h-8 text-white" />
                  </div>
               </div>
               
               <div className="absolute top-8 text-white/50">
                  <span className="text-4xl">↓</span>
               </div>

           </div>

           <h2 className="text-lg font-semibold text-gray-900">Here you will see all your withdrawals</h2>
        </div>

      </div>
    </div>
  );
};

export default OutgoingPayments;
