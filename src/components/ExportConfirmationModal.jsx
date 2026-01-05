import React from 'react';
import { X, Download } from 'lucide-react';

const ExportConfirmationModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm transition-all">
      <div className="bg-white rounded-2xl shadow-xl w-[500px] p-6 relative flex flex-col gap-6">
        {/* Header */}
        <div>
          <div className="flex justify-between items-start mb-1">
            <h2 className="text-lg font-semibold text-gray-900">Confirm your export</h2>
            <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-sm text-gray-500">Are you sure you want to export with the following criteria?</p>
        </div>

        {/* Content */}
        <div className="py-8 text-center">
          <p className="text-gray-500 text-sm">No filters applied, all orders will be exported.</p>
        </div>

        {/* Action Button */}
        <button className="w-full flex items-center justify-center gap-2 h-11 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors cursor-pointer">
          <Download className="w-5 h-5" />
          Export
        </button>
      </div>
    </div>
  );
};

export default ExportConfirmationModal;
