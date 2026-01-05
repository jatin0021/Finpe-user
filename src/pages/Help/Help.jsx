import { useState } from "react";
import {
  Plus,
  ExternalLink,
  X,
  Upload,
} from "lucide-react";

const Help = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* ===== Header ===== */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Help</h1>

        <button
          onClick={() => setOpenModal(true)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          <Plus size={16} />
          New ticket
        </button>
      </div>

      {/* ===== FAQ Card ===== */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-medium text-gray-900 mb-1">FAQ</h2>
          <p className="text-sm text-gray-500">
            Please visit our Support page.
          </p>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-lg text-green-600 hover:bg-green-50">
          Visit Support page
          <ExternalLink size={14} />
        </button>
      </div>

      {/* ===== Tickets Card ===== */}
      <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center">
        <h2 className="font-medium text-gray-900 mb-2">Tickets</h2>

        <p className="text-sm text-gray-500 mb-4">
          Here you will see your support tickets
        </p>

        <p className="text-sm text-gray-500 mb-6">
          Add new file or document.
        </p>

        <button
          onClick={() => setOpenModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          <Plus size={16} />
          New ticket
        </button>
      </div>

      {/* ===== New Ticket Modal ===== */}
      {openModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 relative">
            
            {/* Close */}
            <button
              onClick={() => setOpenModal(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
            >
              <X size={18} />
            </button>

            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              New ticket
            </h2>

            {/* Subject */}
            <input
              type="text"
              placeholder="Subject"
              className="w-full mb-3 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />

            {/* Message */}
            <textarea
              placeholder="Message"
              rows={4}
              className="w-full mb-4 px-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-green-500 outline-none"
            />

            {/* Upload */}
            <div className="border border-dashed border-gray-300 rounded-xl p-4 mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <Upload size={18} />
                <span>Drag and drop</span>
              </div>

              <button className="text-sm text-green-600 font-medium">
                Browse
              </button>
            </div>

            <p className="text-xs text-gray-500 mb-4">
              Allowed formats: png, jpg, jpeg, pdf, zip
            </p>

            {/* Info */}
            <div className="text-xs text-gray-500 space-y-1 mb-5">
              <p>We answer every email within a 24 hour period.</p>
              <p>
                • Have ecommerce or API integration issue? Please check common
                issues: developer.coingate.com/docs/issues
              </p>
              <p>• FAQ support: support.coingate.com</p>
              <p>• Or write to support@coingate.com</p>
            </div>

            {/* Submit */}
            <button
              onClick={() => setOpenModal(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700"
            >
              Submit
              <ExternalLink size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Help;
