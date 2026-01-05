import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { Info, Plus, Gift, ChevronDown } from "lucide-react";

const Home = () => {

    const [showAlerts, setShowAlerts] = useState(false);
    const navigate = useNavigate();

  return (
    <>
    <div className="space-y-6 bg-gray-50 p-6">

      {/* ===== Alert ===== */}
      <div className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl px-4 py-4 text-sm text-gray-700">
        <Info className="w-4 h-4 mt-0.5 text-gray-500" />
        <p className="text-lg">
          We’ve updated our Terms & Conditions, effective January 1, 2026.
          Please review the updated terms and new MiCA-related policies in the{" "}
          <span className="text-green-600 cursor-pointer hover:underline">
            Legal
          </span>{" "}
          section.
        </p>
      </div>

      {/* ===== Overview ===== */}
      <div className="space-y-3">

      {/* ===== Show more alerts toggle ===== */}
      <button
        onClick={() => setShowAlerts(!showAlerts)}
        className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition"
      >
        Show more alerts (1)
        <ChevronDown
          size={16}
          className={`transition-transform duration-300 ${
            showAlerts ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* ===== Alerts dropdown ===== */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          showAlerts ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {/* ===== Overview ===== */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-gray-900 mb-1">
          Overview
        </h2>

        <p className="text-sm text-gray-500 mb-4">
          Your balance from all accounts.
        </p>

        <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          €0.00
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            disabled
            className="px-4 py-2 text-sm rounded-lg border border-gray-200 text-gray-400 cursor-not-allowed"
          >
            Withdraw
          </button>

          <button
            disabled
            className="px-4 py-2 text-sm rounded-lg border border-gray-200 text-gray-400 cursor-not-allowed"
          >
            Convert
          </button>

          <button onClick={() => navigate('/business-details')} className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition cursor-pointer">
            <Plus size={16} />
            Create new business
          </button>
        </div>
      </div>
      </div>

      
    </div>

      {/* ===== Balance accounts ===== */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-4">
          Balance accounts
        </h3>

        <div className="flex flex-col items-center justify-center py-16 text-center text-gray-500">
          <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-gray-200 rounded-md" />
          </div>

          <p className="font-medium text-gray-700">No results found</p>
          <p className="text-sm text-gray-400">No results found.</p>
        </div>

        <div className="text-sm text-green-600 font-medium cursor-pointer hover:underline">
          All accounts (0)
        </div>
      </div>

      {/* ===== Gift card promo ===== */}
      <div className="flex items-center justify-between bg-white border border-gray-200 rounded-xl px-6 py-4">
        <div>
          <h4 className="text-sm font-semibold text-gray-900">
            Explore our gift card store
          </h4>
          <p className="text-sm text-gray-500">
            Easy way to convert your crypto to physical goods.
          </p>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-green-600 border border-green-200 rounded-lg hover:bg-green-50 transition cursor-pointer">
          <Gift size={16} />
          Go to gift cards
        </button>
      </div>
    </div>
    </>
  )
}

export default Home