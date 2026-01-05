import { useState } from "react";
import {
  Download,
  Upload,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  X,
  Info,
} from "lucide-react";

const Withdrawl = () => {
  const [activeTab, setActiveTab] = useState("activity");
  const [showPrevExports, setShowPrevExports] = useState(false);
  const [showExportConfirm, setShowExportConfirm] = useState(false);
  const [open, setOpen] = useState(null);

  return (
    <div className="space-y-6 p-6">
      {/* ===== Header ===== */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Withdrawals</h1>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowPrevExports(true)}
            className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <Download size={16} />
            Previous exports
          </button>

          <button
            onClick={() => setShowExportConfirm(true)}
            className="flex items-center gap-2 px-3 py-2 text-sm border border-green-200 text-green-600 bg-green-50 rounded-lg hover:bg-green-100"
          >
            <Download size={16} />
            Export
          </button>

          <button className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-green-600 rounded-lg hover:bg-green-700">
            <Upload size={16} />
            Withdraw
          </button>
        </div>
      </div>

      {/* ===== Verification Banner ===== */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-start gap-4">
        <div className="flex  items-start gap-3">
          <Info className="w-5 h-5 text-gray-400 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-gray-900 mb-1">
              Personal verification required
            </p>
            <p className="text-sm text-gray-500">
              Please submit your personal details to proceed.
            </p>
          </div>
        </div>

        <button className="px-4 py-2 ml-8 text-sm text-white bg-green-600 rounded-lg hover:bg-green-700">
          Verify personal identity
        </button>
      </div>

      {/* ===== Tabs ===== */}
      <div className="bg-white border border-gray-200 rounded-xl">
        <div className="flex p-6">
          {[
            { key: "activity", label: "Activity" },
            { key: "addresses", label: "Withdrawal addresses" },
            { key: "actions", label: "Required actions" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2 text-sm font-medium ${
                activeTab === tab.key
                  ? "text-green-600 border-green-600 bg-green-50"
                  : "text-gray-500 bg-gray-200 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ===== Tab Content ===== */}
        <div className="p-6">
          {/* ---- Activity ---- */}
          {activeTab === "activity" && (
            <div className="flex flex-col items-center justify-center text-center py-10">
              <div className="w-40 h-40 rounded-full bg-gray-100 flex items-center justify-center mb-6">
                <span className="text-5xl lg:text-8xl">€</span>
              </div>
              <p className="font-medium text-gray-900">
                Here you will see all your withdrawals
              </p>
            </div>
          )}

          {/* ---- Withdrawal addresses ---- */}
          {activeTab === "addresses" && (
            <div className="flex flex-col items-center justify-center text-center py-10">
              <div className="w-40 h-40 rounded-full bg-gray-100 flex items-center justify-center mb-6">
                <span className="text-4xl">👤</span>
              </div>
              <p className="font-medium text-gray-900 mb-1">
                Here you will create and edit your withdrawal addresses
              </p>
              <p className="text-sm text-gray-500">
                Setup withdrawal address to start managing your withdrawals
                smoothly.
              </p>
            </div>
          )}

          {/* ---- Required actions ---- */}
          {activeTab === "actions" && (
             <>
      {/* ===== Filters ===== */}
      <div className="flex flex-wrap gap-2 mb-4 relative">
        {/* Date range */}
        <button
          onClick={() => setOpen(open === "date" ? null : "date")}
          className="flex items-center gap-1 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          Date range <ChevronDown size={14} />
        </button>

        {/* Status */}
        <button
          onClick={() => setOpen(open === "status" ? null : "status")}
          className="flex items-center gap-1 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          Status <ChevronDown size={14} />
        </button>

        {/* From */}
        <button
          onClick={() => setOpen(open === "from" ? null : "from")}
          className="flex items-center gap-1 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          From <ChevronDown size={14} />
        </button>

        {/* To */}
        <button
          onClick={() => setOpen(open === "to" ? null : "to")}
          className="flex items-center gap-1 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          To <ChevronDown size={14} />
        </button>

        {/* ===== Date dropdown ===== */}
        {open === "date" && (
          <div className="absolute top-12 left-0 z-20 bg-white border border-gray-300 rounded-xl shadow-lg p-4 w-[300px]">
            <div className="flex gap-2 mb-3">
              {["30 Days", "7 days", "All time"].map((t) => (
                <button
                  key={t}
                  className={`px-3 py-1 text-sm rounded-lg ${
                    t === "All time"
                      ? "bg-green-50 text-green-600"
                      : "border border-gray-300"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="text-sm font-medium mb-2 flex items-center justify-between">
              January 2026
              <div className="flex gap-1">
                <ChevronLeft size={16} />
                <ChevronRight size={16} />
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-sm text-gray-700">
              {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                <div key={d} className="text-xs text-gray-400">
                  {d}
                </div>
              ))}
              {Array.from({ length: 31 }, (_, i) => (
                <div
                  key={i}
                  className={`py-1 rounded ${
                    i + 1 === 3
                      ? "bg-green-500 text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===== Status dropdown ===== */}
        {open === "status" && (
          <div className="absolute top-12 left-[120px] z-20 bg-white border border-gray-300 rounded-xl shadow-lg p-4 w-[260px]">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium text-sm">Status</span>
              <button className="flex items-center gap-1 text-xs text-gray-400">
                Reset <X size={12} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                "Canceled",
                "Completed",
                "Failed",
                "Pending",
                "Processing",
                "Queued",
              ].map((s) => (
                <label
                  key={s}
                  className="flex items-center gap-2 p-2 border border-gray-300 rounded-lg cursor-pointer"
                >
                  <input type="radio" name="status" />
                  {s}
                </label>
              ))}
            </div>
          </div>
        )}

        {/* ===== From dropdown ===== */}
        {open === "from" && (
          <div className="absolute top-12 left-[210px] z-20 bg-white border border-gray-200 rounded-xl shadow-lg p-4 w-[220px]">
            <div className="flex items-center justify-between mb-2 text-sm">
              From
              <button className="flex items-center gap-1 text-xs text-gray-400">
                Reset <X size={12} />
              </button>
            </div>
            <input
              placeholder="From"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
            />
          </div>
        )}

        {/* ===== To dropdown ===== */}
        {open === "to" && (
          <div className="absolute top-12 left-[300px] z-20 bg-white border border-gray-200 rounded-xl shadow-lg p-4 w-[220px]">
            <div className="flex items-center justify-between mb-2 text-sm">
              To
              <button className="flex items-center gap-1 text-xs text-gray-400">
                Reset <X size={12} />
              </button>
            </div>
            <input
              placeholder="To"
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
            />
          </div>
        )}
      </div>

      {/* ===== Search ===== */}
      <input
        placeholder="Search by withdrawal ID, transaction ID..."
        className="w-full px-3 py-2 mb-6 text-sm border border-gray-200 rounded-lg"
      />

      {/* ===== Empty State ===== */}
      <div className="flex flex-col items-center justify-center text-center py-10 border border-gray-100 rounded-xl">
        <div className="w-40 h-40 rounded-full bg-gray-100 flex items-center justify-center mb-6">
          📦
        </div>
        <p className="font-medium text-gray-900">No results found</p>
        <p className="text-sm text-gray-500">No results found.</p>
      </div>

      {/* ===== Pagination ===== */}
      <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
        <div>
          Items per page{" "}
          <select className="border border-gray-200 rounded px-2 py-1 ml-1">
            <option>20</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span>Page 1/0</span>
          <button className="p-1 border rounded disabled:opacity-50">
            <ChevronLeft size={14} />
          </button>
          <button className="p-1 border rounded disabled:opacity-50">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </>
          )}
        </div>
      </div>

      {/* ===== Previous Exports Modal ===== */}
      {showPrevExports && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-md p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Existing exports</h3>
              <button onClick={() => setShowPrevExports(false)}>
                <X size={16} />
              </button>
            </div>

            <p className="text-sm text-gray-500 mb-6">
              These are the exports that have been created in the past.
            </p>

            <div className="flex items-center justify-center gap-3 text-sm text-gray-500">
              Page 1/0
              <ChevronLeft size={14} />
              <ChevronRight size={14} />
            </div>
          </div>
        </div>
      )}

      {/* ===== Export Confirmation Modal ===== */}
      {showExportConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Confirm your export</h3>
              <button onClick={() => setShowExportConfirm(false)}>
                <X size={16} />
              </button>
            </div>

            <p className="text-sm text-gray-500 mb-4">
              Are you sure you want to export with the following criteria?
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

export default Withdrawl;
