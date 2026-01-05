import { useState } from "react";
import {
  ArrowUpRight,
  ArrowDownLeft,
  Download,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const Account = () => {
  const [showExports, setShowExports] = useState(false);
  const [showValue, setShowValue] = useState(false);
  const [showBalance, setShowBalance] = useState(false);

  return (
    <div className="space-y-6 p-6 min-h-screen">

      {/* ================= Balance Header ================= */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h2 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold text-gray-900 mb-2">
          Balance accounts
        </h2>
        <p className="text-sm text-gray-500 mb-2">
          Your balance from all accounts.
        </p>

        <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">€0.00</div>

        <div className="flex gap-2">
          <button
            disabled
            className="px-4 py-2 text-sm rounded-lg border text-gray-300 cursor-not-allowed"
          >
            Withdraw
          </button>
          <button
            disabled
            className="px-4 py-2 text-sm rounded-lg border text-gray-300 cursor-not-allowed"
          >
            Convert
          </button>
        </div>
      </div>

      {/* ================= Filters ================= */}
      <div className="bg-white border border-gray-300 rounded-2xl p-4 space-y-4 relative text-gray-400">

        {/* Top actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowExports(true)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg border border-gray-300 hover:bg-gray-50"
          >
            <Download size={16} />
            Previous exports
          </button>

          <button className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg border border-gray-300 bg-green-50 text-green-600">
            <Download size={16} />
            Export
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          <button className="px-3 py-1.5 text-sm rounded-lg border border-gray-300">
            Currency
          </button>

          {/* Value filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowValue(!showValue);
                setShowBalance(false);
              }}
              className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 flex items-center gap-1"
            >
              Value
              <ChevronDown size={14} />
            </button>

            {showValue && (
              <div className="absolute top-full mt-2 w-64 bg-white border border-gray-300 rounded-xl shadow-lg p-4 z-20">
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span>Value</span>
                  <button
                    onClick={() => setShowValue(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X size={14} />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-500">From</label>
                    <input
                      className="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm"
                      placeholder="From"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">To</label>
                    <input
                      className="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm"
                      placeholder="To"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Balance filter */}
          <div className="relative">
            <button
              onClick={() => {
                setShowBalance(!showBalance);
                setShowValue(false);
              }}
              className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 flex items-center gap-1"
            >
              Balance
              <ChevronDown size={14} />
            </button>

            {showBalance && (
              <div className="absolute top-full mt-2 w-64 bg-white border border-gray-300 rounded-xl shadow-lg p-4 z-20">
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span>Balance</span>
                  <button
                    onClick={() => setShowBalance(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X size={14} />
                  </button>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-500">From</label>
                    <input
                      className="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm"
                      placeholder="From"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">To</label>
                    <input
                      className="w-full border border-gray-300 rounded-lg px-2 py-1 text-sm"
                      placeholder="To"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Search */}
        <input
          placeholder="Search..."
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
        />

        {/* Empty state */}
        <div className="border border-gray-300 rounded-xl py-16 flex flex-col items-center text-center text-gray-400">
          <div className="w-20 h-20 bg-gray-100 rounded-full mb-4" />
          <p className="font-medium">No results found</p>
          <p className="text-sm">No results found.</p>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            Items per page
            <select className="border border-gray-300 rounded-lg px-2 py-1">
              <option>20</option>
              <option>30</option>
              <option>40</option>
              <option>50</option>
            </select>
          </div>

          <div className="flex items-center gap-6">
            Page 1/1
            <button className="p-1 border border-gray-300 rounded-lg">
              <ChevronLeft size={14} />
            </button>
            <button className="p-1 border border-gray-300 rounded-lg">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* ================= Previous Exports Modal ================= */}
      {showExports && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl w-full max-w-sm p-4 relative">
            <button
              onClick={() => setShowExports(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
            >
              <X size={16} />
            </button>

            <h3 className="text-sm font-semibold mb-2">
              Existing exports
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              These are the exports that have been created in the past.
            </p>

            <div className="flex justify-center gap-2">
              <button className="p-1 border rounded-lg">
                <ChevronLeft size={14} />
              </button>
              <span className="text-sm">Page 1/0</span>
              <button className="p-1 border rounded-lg">
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Account;
