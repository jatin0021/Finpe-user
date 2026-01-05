import React, { useState } from 'react';
import { 
  CloudDownload, 
  Download, 
  Plus, 
  Info,
  Users
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PreviousExportsModal from '../../../components/PreviousExportsModal';
import ExportConfirmationModal from '../../../components/ExportConfirmationModal';

const IconButton = ({ icon: Icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className="flex items-center gap-2 h-[42px] px-4 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors cursor-pointer"
  >
    <Icon className="w-5 h-5 text-gray-500" />
    {label}
  </button>
);

const Beneficiaries = () => {
  const navigate = useNavigate();
  const [showExportsModal, setShowExportsModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);

  return (
    <div className="p-6 max-w-[920px] mx-auto space-y-6">
      <PreviousExportsModal isOpen={showExportsModal} onClose={() => setShowExportsModal(false)} />
      <ExportConfirmationModal isOpen={showExportModal} onClose={() => setShowExportModal(false)} />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Contacts</h1>
        <div className="flex items-center gap-2">
          <IconButton icon={CloudDownload} label="Previous exports" onClick={() => setShowExportsModal(true)} />
          <IconButton icon={Download} label="Export" onClick={() => setShowExportModal(true)} />
          <button className="flex items-center gap-2 h-[42px] px-4 bg-gray-100 hover:bg-gray-200 text-gray-500 font-semibold rounded-xl text-sm transition-colors cursor-not-allowed">
            <Plus className="w-5 h-5" />
            New contact
          </button>
        </div>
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

        <h2 className="text-lg font-semibold text-gray-900 mb-2">Here you will create and edit your contacts</h2>
        <p className="text-gray-500 max-w-md">Setup beneficiary to start managing your cryptocurrency payments smoothly.</p>

      </div>
    </div>
  );
};

export default Beneficiaries;
