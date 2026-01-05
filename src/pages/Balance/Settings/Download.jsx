import { useState } from "react";
import { ChevronLeft, Info, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Download = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("monthly");

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="max-w-2xl mx-auto">

        {/* ===== Header ===== */}
        <div className="flex items-center gap-2 mb-4">
          <ChevronLeft className="w-10 h-7 text-gray-600 cursor-pointer" onClick={() => navigate('/settings')} />
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Invoices</h1>
        </div>

        {/* ===== Card ===== */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4">

          {/* ===== Tabs ===== */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-4">
            <button
              onClick={() => setActiveTab("monthly")}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition ${
                activeTab === "monthly"
                  ? "bg-green-100 text-green-600"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              Monthly reports
            </button>

            <button
              onClick={() => setActiveTab("user")}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition ${
                activeTab === "user"
                  ? "bg-green-100 text-green-600"
                  : "text-gray-600 hover:text-gray-800"
              }`}
            >
              User requested reports
            </button>
          </div>

          {/* ===== Monthly Reports ===== */}
          {activeTab === "monthly" && (
            <>
              <div className="flex items-start gap-3 bg-gray-50 border border-gray-200 rounded-xl p-4 mb-4">
                <Info className="w-5 h-5 text-gray-500 mt-0.5" />
                <p className="text-sm text-gray-600">
                  Invoice for the previous month becomes available on the 15th day of every month.
                </p>
              </div>

              <div className="relative">
                <select className="w-full appearance-none px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                  <option>2026</option>
                  <option>2025</option>
                  <option>2024</option>
                </select>
                <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </>
          )}

          {/* ===== User Requested Reports ===== */}
          {activeTab === "user" && (
            <div className="flex items-start gap-3 bg-gray-50 border border-gray-200 rounded-xl p-4 ">
              <Info className="w-5 h-5 text-gray-500 mt-0.5" />
              <p className="text-sm text-gray-600">
                User requested reports will be stored for 3 months to be downloaded.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Download;
