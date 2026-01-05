import { useState } from "react";
import { Info, Download } from "lucide-react";

const Statement = () => {
  const [showToast, setShowToast] = useState(false);

  const handleDownload = () => {
    setShowToast(true);

    // auto hide toast
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <div className="relative space-y-6 max-w-xl mx-auto p-6">

      {/* ===== Title ===== */}
      <h1 className="text-2xl font-semibold text-gray-900">
        Statements
      </h1>

      {/* ===== Info Box ===== */}
      <div className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4">
        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
          <Info className="w-4 h-4 text-gray-600" />
        </div>

        <p className="text-sm text-gray-600">
          Statement for the month becomes available on the first day of the
          following month.
        </p>
      </div>

      {/* ===== Current Statement ===== */}
      <div className="flex items-center justify-between bg-white border border-gray-200 rounded-xl p-4">
        <div>
          <p className="text-sm font-medium text-gray-900">
            Current statement
          </p>
          <p className="text-sm text-gray-500">
            Generate a statement up to now
          </p>
        </div>

        <button
          onClick={handleDownload}
          className="w-10 h-10 rounded-lg bg-green-600 text-white flex items-center justify-center hover:bg-green-700 transition"
        >
          <Download size={18} />
        </button>
      </div>

      {/* ===== Toast Message ===== */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50">
          <div className="bg-gray-900 text-white text-sm px-4 py-3 rounded-lg shadow-lg">
            No report data available
          </div>
        </div>
      )}
    </div>
  );
};

export default Statement;
