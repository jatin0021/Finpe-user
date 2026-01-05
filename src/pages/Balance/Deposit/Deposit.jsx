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

const Deposit = () => {
  const [activeTab, setActiveTab] = useState("activity");
  const [open, setOpen] = useState(null);

  return (
    <div className="space-y-6 p-6">
      {/* ===== Header ===== */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl lg:text-3xl font-semibold text-gray-900">Deposits</h1>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-green-600 rounded-lg hover:bg-green-700">
            <Upload size={16} />
            New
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
          onClick={() => setOpen(open === "from" ? null : "Ledger")}
          className="flex items-center gap-1 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          Ledger account <ChevronDown size={14} />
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
          <div className="absolute top-12 left-[120px] z-20 bg-white border border-gray-300 rounded-xl shadow-lg p-4 w-[280px]">
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium text-sm">Status</span>
              <button className="flex items-center gap-1 text-xs text-gray-400">
                Reset <X size={12} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              {[
                "Pending",
                "Error",
                "Rejected",
                "Completed"
              ].map((s) => (
                <label
                  key={s}
                  className="flex items-center gap-2 py-3 px-4 border border-gray-300 rounded-lg cursor-pointer"
                >
                  <input type="radio" name="status" />
                  {s}
                </label>
              ))}
            </div>
          </div>
        )}

        {/* ===== From dropdown ===== */}
        {open === "Ledger" && (
          <div className="absolute top-12 left-[210px] z-20 bg-white border border-gray-200 rounded-xl shadow-lg p-4 w-[220px]">
            <div className="flex items-center justify-between text-sm">
              Ledger account
              <button className="flex items-center gap-1 text-xs text-gray-400">
                Reset <X size={12} />
              </button>
            </div>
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
        <div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center mb-6">
          📦
        </div>
        <p className="font-medium text-gray-900">No results found</p>
        <p className="text-sm text-gray-500">No results found.</p>
      </div>

      {/* ===== Pagination ===== */}
      <div className="flex items-center justify-center gap-6 mt-4 text-sm text-gray-500">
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

        {/* Ledger account */}
        <button
          onClick={() => setOpen(open === "from" ? null : "Ledger")}
          className="flex items-center gap-1 px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          Ledger account <ChevronDown size={14} />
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

        {/* ===== From dropdown ===== */}
        {open === "Ledger" && (
          <div className="absolute top-12 left-[210px] z-20 bg-white border border-gray-200 rounded-xl shadow-lg p-4 w-[220px]">
            <div className="flex items-center justify-between text-sm">
              Ledger account
              <button className="flex items-center gap-1 text-xs text-gray-400">
                Reset <X size={12} />
              </button>
            </div>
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
        <div className="w-32 h-32 rounded-full bg-gray-100 flex items-center justify-center mb-6">
          📦
        </div>
        <p className="font-medium text-gray-900">No results found</p>
        <p className="text-sm text-gray-500">No results found.</p>
      </div>

      {/* ===== Pagination ===== */}
      <div className="flex items-center justify-center gap-6 mt-4 text-sm text-gray-500">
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
    </div>
  );
};

export default Deposit;
