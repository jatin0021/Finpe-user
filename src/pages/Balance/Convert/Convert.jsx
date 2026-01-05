import { ChevronLeft, ChevronDown, ChevronRight, ArrowUpDown, Check } from "lucide-react";

const Convert = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center px-4 py-10">
      <div className="w-full max-w-lg">

        {/* ===== Header ===== */}
        <div className="flex items-center gap-2 mb-6 text-gray-900 font-semibold">
          <ChevronLeft size={22} />
          <span className="text-lg md:text-2xl">Convert</span>
        </div>

        {/* ===== Card ===== */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">

          {/* Gradient container */}
          <div className="relative rounded-xl bg-gradient-to-b from-green-100 to-green-50 p-4">

            {/* FROM */}
            <div className="bg-white rounded-xl p-4 mb-3">
              <div className="flex justify-between text-gray-500 mb-2">
                <span>From</span>
                <span>
                  Available: 2.225 BTC{" "}
                  <span className="text-green-600 cursor-pointer">
                    Deposit
                  </span>
                </span>
              </div>

              <div className="flex items-center justify-between">
                <input
                  type="text"
                  value="0.008"
                  readOnly
                  className="text-2xl font-semibold text-gray-900 bg-transparent outline-none w-1/2"
                />

                <button className="flex items-center gap-1 text-sm font-medium cursor-pointer">
                  BTC
                  <span className="w-5 h-5 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center">
                    ₿
                  </span>
                  <ChevronDown size={14} />
                </button>
              </div>

              <div className="flex items-center gap-2 text-xs mt-2">
                <div className="h-1 flex-1 bg-gray-200 rounded" />
                <span className="text-green-600 cursor-pointer">
                  Max
                </span>
              </div>
            </div>

            {/* Swap icon */}
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-4 z-10">
              <div className="w-8 h-8 rounded-full bg-white border flex items-center justify-center shadow-sm">
                <ArrowUpDown size={16} />
              </div>
            </div>

            {/* TO */}
            <div className="bg-white rounded-xl p-4 pt-6 mt-6 opacity-70">
              <div className="text-xs text-gray-500 mb-2">
                To
              </div>

              <div className="flex items-center justify-between">
                <div className="h-6 w-24 bg-gray-100 rounded" />

                <button className="flex items-center gap-1 text-sm font-medium text-gray-600 cursor-pointer">
                  USDC
                  <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center">
                    $
                  </span>
                  <ChevronDown size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* ===== Info ===== */}
          <div className="mt-6">
            <p className="font-medium text-gray-900 mb-3">
              Complete a deposit to unlock currency exchange
            </p>

            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <Check size={16} className="text-green-600" />
                Fee free deposits
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} className="text-green-600" />
                Instantly on and off ramp
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} className="text-green-600" />
                Seamlessly switch from fiat to crypto, and back again
              </li>
            </ul>
          </div>

          {/* ===== CTA ===== */}
          <button className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white rounded-lg py-2.5 text-sm font-medium flex items-center justify-center gap-2 cursor-pointer">
            Make a deposit
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Convert;
