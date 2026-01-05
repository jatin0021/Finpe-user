import React, { useState } from 'react';
import { 
  Plus, 
  Info, 
  ChevronLeft,
  Users,
  ChevronRight,
  Mail
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CreateInvoice = () => {
  const navigate = useNavigate();
  const [view, setView] = useState('list'); // 'list' | 'create'
  const [contactType, setContactType] = useState('person'); // 'person' | 'business'

  if (view === 'create') {
    return (
        <div className="p-6 max-w-[600px] mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => setView('list')}
                    className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors cursor-pointer"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Add contact</h1>
            </div>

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

            {/* Form Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-6">
                
                {/* Tabs */}
                <div className="bg-gray-50 p-1 rounded-xl flex">
                    <button 
                        onClick={() => setContactType('person')}
                        className={`flex-1 py-1.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                            contactType === 'person' 
                                ? 'bg-green-100 text-green-700 shadow-sm' 
                                : 'text-gray-600 hover:text-gray-900'
                        }`}
                    >
                        Person
                    </button>
                    <button 
                        onClick={() => setContactType('business')}
                        className={`flex-1 py-1.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                            contactType === 'business' 
                                ? 'bg-green-100 text-green-700 shadow-sm' 
                                : 'text-gray-600 hover:text-gray-900'
                        }`}
                    >
                        Business
                    </button>
                </div>

                {/* Fields */}
                <div className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-gray-700">First name</label>
                        <input 
                            type="text" 
                            placeholder="First name"
                            className="w-full h-11 px-4 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-400"
                        />
                    </div>
                    
                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-gray-700">Surname</label>
                        <input 
                            type="text" 
                            placeholder="Surname"
                            className="w-full h-11 px-4 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-400"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <div className="relative">
                            <input 
                                type="email" 
                                placeholder="Email"
                                className="w-full h-11 pl-4 pr-10 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-400"
                            />
                            <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-medium text-gray-700">External contact ID</label>
                        <input 
                            type="text" 
                            placeholder="External contact ID used in your system"
                            className="w-full h-11 px-4 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition-all placeholder-gray-400"
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-end pt-2">
                    <button className="flex items-center gap-1 px-4 py-2 bg-gray-100 text-gray-400 font-semibold rounded-xl cursor-not-allowed text-sm hover:bg-gray-200 transition-colors">
                        Save address
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>

            </div>
        </div>
    );
  }

  return (
    <div className="p-6 max-w-[600px] mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 flex items-center gap-2">
            <button className="md:hidden mr-2 cursor-pointer">
                 <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            Request money
        </h1>
        <button 
            onClick={() => setView('create')}
            className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 hover:bg-green-100 font-semibold rounded-xl transition-colors text-sm cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          New contact
        </button>
      </div>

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

      {/* Main Content Card (Empty State) */}
      <div className="bg-white border border-gray-200 rounded-2xl p-8 min-h-[400px] flex flex-col items-center justify-center text-center">
        
        {/* Illustration Placeholder */}
        <div className="relative w-[220px] h-[220px] bg-green-950 rounded-full flex items-center justify-center mb-8 overflow-hidden">
           {/* Decorative circles to mimic the 'hand holding users' graphic */}
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-green-900/50" />
           <div className="z-10 flex gap-[-10px]">
              <div className="w-16 h-16 rounded-full bg-green-500 border-4 border-green-950 flex items-center justify-center -mr-4 mt-8">
                  <Users className="w-8 h-8 text-white" />
              </div>
              <div className="w-20 h-20 rounded-full bg-green-500 border-4 border-green-950 flex items-center justify-center z-10 mb-8">
                  <Users className="w-10 h-10 text-white" />
              </div>
              <div className="w-16 h-16 rounded-full bg-green-500 border-4 border-green-950 flex items-center justify-center -ml-4 mt-8">
                  <Users className="w-8 h-8 text-white" />
              </div>
           </div>
           {/* 'Hand' abstraction */}
           <div className="absolute bottom-0 w-32 h-16 bg-white/10 blur-xl rounded-full" />
        </div>

        <h2 className="text-lg font-semibold text-gray-900 mb-2">Here you will see all contacts you can request money from</h2>
        <p className="text-gray-500 max-w-md mb-8">Set up your first contact.</p>

        <button 
            onClick={() => setView('create')}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors cursor-pointer"
        >
          <Plus className="w-5 h-5" />
          New contact
        </button>

      </div>
    </div>
  );
};

export default CreateInvoice;
