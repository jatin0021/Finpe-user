import React, { useState } from 'react';
import { 
  CloudDownload, 
  Download, 
  RotateCcw
} from 'lucide-react';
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

const SubmittedRefunds = () => {
    const [showExportsModal, setShowExportsModal] = useState(false);
    const [showExportModal, setShowExportModal] = useState(false);

  return (
    <div className="p-6 max-w-[920px] mx-auto space-y-6">
      <PreviousExportsModal isOpen={showExportsModal} onClose={() => setShowExportsModal(false)} />
      <ExportConfirmationModal isOpen={showExportModal} onClose={() => setShowExportModal(false)} />
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Refunds</h1>
        <div className="flex items-center gap-2">
          <IconButton icon={CloudDownload} label="Previous exports" onClick={() => setShowExportsModal(true)} />
          <IconButton icon={Download} label="Export" onClick={() => setShowExportModal(true)} />
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm min-h-[400px] flex flex-col items-center justify-center">
        
        <div className="flex flex-col items-center justify-center space-y-6">
            {/* Placeholder for Rive Animation */}
            <div className="w-[220px] h-[220px] bg-green-900 rounded-full flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 border-4 border-white/20 rounded-full scale-75" />
                <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-lg z-10">
                   <RotateCcw className="w-12 h-12 text-white" />
                </div>
                {/* Decorative elements to mimic the "coin" look */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] border border-white/10 rounded-full animate-pulse" />
            </div>

            <h2 className="text-lg font-semibold text-gray-900">Here you will see all your refunds</h2>
        </div>

      </div>
    </div>
  );
};

export default SubmittedRefunds;
