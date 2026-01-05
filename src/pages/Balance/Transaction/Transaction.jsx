import { useState } from "react";
import {
  Download,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const Transaction = () => {
  const [showPreviousExports, setShowPreviousExports] = useState(false);
  const [showConfirmExport, setShowConfirmExport] = useState(false);

  return (
    <div className="space-y-6 p-6">

      {/* ===== Header ===== */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl md:text-2xl lg:text-3xl font-semibold text-gray-900">
          Ledger transactions
        </h1>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPreviousExports(true)}
            className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            Previous exports
          </button>

          <button
            onClick={() => setShowConfirmExport(true)}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      {/* ===== Empty State ===== */}
      <div className="bg-white border border-gray-200 rounded-2xl p-10 flex flex-col items-center text-center">
        <div className="w-32 h-32 rounded-full bg-green-50 flex items-center justify-center mb-6">
          <span className="text-5xl">💱</span>
        </div>

        <p className="font-medium text-gray-900">
          Here you will see all your transactions
        </p>
      </div>

      {/* ===== Previous Exports Modal ===== */}
      {showPreviousExports && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-5 relative">
            <button
              onClick={() => setShowPreviousExports(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
            >
              <X size={18} />
            </button>

            <h3 className="text-sm font-semibold text-gray-900 mb-1">
              Existing exports
            </h3>

            <p className="text-sm text-gray-500 mb-6">
              These are the exports that have been created in the past.
            </p>

            <div className="flex items-center justify-center gap-3 text-sm text-gray-500">
              <span>Page 1/0</span>
              <button className="p-1 border rounded disabled:opacity-40" disabled>
                <ChevronLeft size={14} />
              </button>
              <button className="p-1 border rounded disabled:opacity-40" disabled>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Confirm Export Modal ===== */}
      {showConfirmExport && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6 relative">
            <button
              onClick={() => setShowConfirmExport(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
            >
              <X size={18} />
            </button>

            <h3 className="text-sm font-semibold text-gray-900 mb-2">
              Confirm your export
            </h3>

            <p className="text-sm text-gray-500 mb-6">
              Are you sure you want to export with the following criteria?
              <br />
              <span className="block mt-2">
                No filters applied, all transactions will be exported.
              </span>
            </p>

            <button className="w-full flex items-center justify-center gap-2 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <Download size={16} />
              Export
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Transaction;
