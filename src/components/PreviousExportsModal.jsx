import React from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const PreviousExportsModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm transition-all">
      <div className="bg-white rounded-2xl shadow-xl w-[500px] p-6 relative flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-start mb-1">
          <h2 className="text-lg font-semibold text-gray-900">Existing exports</h2>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-sm text-gray-500 mb-12">These are the exports that have been created in the past.</p>

        {/* Footer / Pagination */}
        <div className="mt-auto flex items-center justify-center gap-4">
          <span className="text-sm text-gray-500 font-medium">Page 1/0</span>
          <div className="flex gap-2">
            <button disabled className="w-9 h-9 flex items-center justify-center border border-gray-200 rounded-lg text-gray-400 opacity-50 cursor-not-allowed">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button disabled className="w-9 h-9 flex items-center justify-center border border-gray-200 rounded-lg text-gray-400 opacity-50 cursor-not-allowed">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviousExportsModal;
