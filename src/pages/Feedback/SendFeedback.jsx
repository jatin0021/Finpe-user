import { useState } from "react";
import {
  ChevronDown,
  Mail,
  Paperclip,
  Search,
  ArrowUpRight,
  Facebook,
  X,
  Linkedin,
  Instagram,
  ArrowUp,
  MessageSquare,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const REQUEST_TYPES = [
  "Payment Issues",
  "Security & Account Safety",
  "Account Help",
  "Technical Problems",
  "Fees & Pricing",
  "Verification and Legal Requests",
  "General Inquiries",
];

const SendFeedback = () => {
  const navigate = useNavigate();
  const [requestOpen, setRequestOpen] = useState(false);
  const [requestType, setRequestType] = useState("");

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* ===== Header ===== */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-green-600 font-bold text-xl">FP</span>
            <span className="font-semibold text-gray-900">FinPE</span>
            <span className="text-sm text-gray-400">| Support</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                placeholder="Search..."
                className="pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm"
              />
            </div>

            <button className="text-sm text-gray-600 hover:underline" onClick={() => navigate('/')}>
              Back to website
            </button>

            <button className="px-4 py-2 text-sm rounded-lg border border-gray-300">
              Submit a request
            </button>
          </div>
        </div>
      </header>

      {/* ===== Content ===== */}
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-4 py-10">
          {/* Breadcrumb */}
          <p className="text-sm text-gray-500 mb-4">
            CoinGate <span className="mx-1">›</span> Submit a request
          </p>

          <h1 className="text-3xl font-semibold text-gray-900 mb-6">
            Submit a request
          </h1>

          {/* Info box */}
          <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 mb-8 text-sm">
            Aim to include as much information and detail in your request as
            possible to reduce delays between replies
          </div>

          {/* ===== Form ===== */}
          <div className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Your email address
              </label>
              <div className="relative">
                <input
                  className="w-full border border-gray-200 rounded-lg px-3 py-2 pr-10 text-sm"
                />
                <Mail className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-medium mb-1">Subject</label>
              <input
                defaultValue="New dashboard feedback"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Description
              </label>
              <textarea
                rows={6}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
              />
              <p className="text-xs text-gray-500 mt-1">
                Please enter the details of your request. A member of our
                support staff will respond as soon as possible.
              </p>
            </div>

            {/* Request Type */}
            <div className="relative">
              <label className="block text-sm font-medium mb-1">
                Request Type
              </label>

              <button
                type="button"
                onClick={() => setRequestOpen(!requestOpen)}
                className="w-full flex items-center justify-between px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white"
              >
                <span className={requestType ? "" : "text-gray-400"}>
                  {requestType || "-"}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </button>

              {requestOpen && (
                <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg">
                  {REQUEST_TYPES.map((item) => (
                    <div
                      key={item}
                      onClick={() => {
                        setRequestType(item);
                        setRequestOpen(false);
                      }}
                      className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs text-gray-500 mt-1">
                Choose the category that best matches your request
              </p>
            </div>

            {/* Order ID */}
            <div>
              <label className="block text-sm font-medium mb-1">Order ID</label>
              <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
              <p className="text-xs text-gray-500 mt-1">
                CoinGate payment invoice ID
              </p>
            </div>

            {/* Refund address */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Refund address <span className="text-gray-400">(optional)</span>
              </label>
              <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
            </div>

            {/* Transaction hash */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Transaction Hash{" "}
                <span className="text-gray-400">(optional)</span>
              </label>
              <input className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm" />
            </div>

            {/* Attachments */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Attachments <span className="text-gray-400">(optional)</span>
              </label>

              <div className="border border-dashed border-gray-300 rounded-lg p-6 text-center text-sm text-gray-600">
                <Paperclip className="w-5 h-5 mx-auto mb-2 text-gray-400" />
                <span className="text-green-600 cursor-pointer">
                  Add file
                </span>{" "}
                or drop files here
              </div>
            </div>

            {/* Submit */}
            <button className="px-6 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium">
              Submit
            </button>
          </div>
        </div>
      </main>

      {/* ===== Footer ===== */}
        <footer className="relative bg-gradient-to-b from-[#0e1627] to-[#0b1220] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10 flex items-center justify-between">
        
        {/* ===== Left section ===== */}
        <div className="flex items-center gap-4">
          {/* Social icons */}
          <div className="flex items-center gap-4 text-gray-400">
            <Facebook className="w-4 h-4 cursor-pointer hover:text-white" />
            <X className="w-4 h-4 cursor-pointer hover:text-white" />
            <Linkedin className="w-4 h-4 cursor-pointer hover:text-white" />
            <Instagram className="w-4 h-4 cursor-pointer hover:text-white" />
          </div>

          {/* Divider */}
          <span className="text-gray-600">|</span>

          {/* Copyright */}
          <span className="text-sm text-gray-400">© FinPE</span>
        </div>

        {/* ===== Right section ===== */}
        <div className="flex items-center gap-4">
          {/* Scroll to top */}
          <button
            onClick={scrollToTop}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-green-500 text-green-400 hover:bg-green-500 hover:text-white transition"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>

      {/* ===== Chat button (bottom-right) ===== */}
      <button className="fixed bottom-6 right-6 w-12 h-12 rounded-xl bg-green-600 flex items-center justify-center shadow-lg hover:bg-green-700 transition">
        <MessageSquare className="w-5 h-5 text-white" />
      </button>
    </footer>
    </div>
  );
};

export default SendFeedback;
