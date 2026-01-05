import { useNavigate } from "react-router-dom";
import { ChevronLeft, Check, ChevronRight, Briefcase, FileText } from "lucide-react";

const Verification = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 pb-20 pt-10 max-w-3xl space-y-8">
      
      {/* ===== Header ===== */}
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(-1)}
            className="group flex items-center justify-center h-10 w-10 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-200 transition-all cursor-pointer"
            aria-label="Back"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <h1 className="font-semibold text-2xl md:text-3xl text-gray-900">Verification</h1>
        </div>

        {/* Progress Bar */}
        <div className="flex w-full items-center gap-4">
          <div 
            role="progressbar" 
            aria-valuemin="0" 
            aria-valuemax="100" 
            className="relative flex-1 h-3 rounded-full bg-gray-100 overflow-hidden"
          >
            <div 
              className="h-full bg-green-600 transition-all duration-500 ease-out" 
              style={{ width: "15%" }}
            />
          </div>
          <div className="whitespace-nowrap text-sm font-medium text-gray-600">
            Progress: 15%
          </div>
        </div>
      </div>

      {/* ===== Status Card ===== */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 space-y-5 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex items-center justify-center h-12 w-12 rounded-full bg-yellow-50 text-yellow-600 shrink-0">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
              <path fill="none" d="M0 0h24v24H0z"></path>
              <path d="M22 7h-9v2h9V7zm0 8h-9v2h9v-2zM5.54 11 2 7.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41L5.54 11zm0 8L2 15.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41L5.54 19z"></path>
            </svg>
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-lg text-gray-900">Fill verification information</h2>
            <p className="text-sm text-gray-500 mt-1">Submit the required information so we can verify your business.</p>
          </div>
        </div>

        <button className="flex w-max items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-green-700 transition-colors cursor-pointer">
          Continue Verification
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* ===== Steps List ===== */}
      <div className="space-y-4">

        {/* Step 1: Business Details */}
        <div className="group flex items-center justify-between p-4 md:p-5 rounded-2xl border border-gray-200 bg-white hover:border-green-200 hover:shadow-sm transition-all cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 text-gray-600">
              <Briefcase className="h-6 w-6" />
              <div className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 ring-2 ring-white">
                <div className="h-1.5 w-1.5 rounded-full bg-gray-500"></div>
              </div>
            </div>
            <div>
              <h2 className="font-semibold text-base text-gray-900">Business details</h2>
              <p className="text-xs text-gray-500 mt-0.5">Click to submit</p>
            </div>
          </div>
          <ChevronRight className="h-6 w-6 text-gray-300 group-hover:text-green-600 transition-colors" />
        </div>

        {/* Step 2: Intended Use */}
        <div className="group flex items-center justify-between p-4 md:p-5 rounded-2xl border border-gray-200 bg-white hover:border-green-200 hover:shadow-sm transition-all cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 text-gray-600">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path fill="none" d="M0 0h24v24H0z"></path>
                <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v4h5v12H6zm5-1h2v-1h1c.55 0 1-.45 1-1v-3c0-.55-.45-1-1-1h-3v-1h4v-2h-2V9h-2v1h-1c-.55 0-1 .45-1 1v3c0 .55.45 1 1 1h3v1H9v2h2v1z"></path>
              </svg>
              <div className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 ring-2 ring-white">
                 <div className="h-1.5 w-1.5 rounded-full bg-gray-500"></div>
              </div>
            </div>
            <div>
              <h2 className="font-semibold text-base text-gray-900">Intended use</h2>
              <p className="text-xs text-gray-500 mt-0.5">0/1 steps completed</p>
            </div>
          </div>
          <ChevronRight className="h-6 w-6 text-gray-300 group-hover:text-green-600 transition-colors" />
        </div>

        {/* Step 3: Financial Details */}
        <div className="group flex items-center justify-between p-4 md:p-5 rounded-2xl border border-gray-200 bg-white hover:border-green-200 hover:shadow-sm transition-all cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 text-gray-600">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path fill="none" d="M0 0h24v24H0z"></path>
                <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v4h5v12H6zm5-1h2v-1h1c.55 0 1-.45 1-1v-3c0-.55-.45-1-1-1h-3v-1h4v-2h-2V9h-2v1h-1c-.55 0-1 .45-1 1v3c0 .55.45 1 1 1h3v1H9v2h2v1z"></path>
              </svg>
              <div className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 ring-2 ring-white">
                 <div className="h-1.5 w-1.5 rounded-full bg-gray-500"></div>
              </div>
            </div>
            <div>
              <h2 className="font-semibold text-base text-gray-900">Financial details</h2>
              <p className="text-xs text-gray-500 mt-0.5">Please fill in the required information</p>
            </div>
          </div>
          <ChevronRight className="h-6 w-6 text-gray-300 group-hover:text-green-600 transition-colors" />
        </div>

        {/* Step 4: Company Structure (Disabled) */}
        <div className="flex items-center justify-between p-4 md:p-5 rounded-2xl border border-gray-200 bg-white opacity-60 cursor-not-allowed">
          <div className="flex items-center gap-4">
             <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 text-gray-400">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path fill="none" d="M0 0h24v24H0z"></path>
                <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v4h5v12H6zm5-1h2v-1h1c.55 0 1-.45 1-1v-3c0-.55-.45-1-1-1h-3v-1h4v-2h-2V9h-2v1h-1c-.55 0-1 .45-1 1v3c0 .55.45 1 1 1h3v1H9v2h2v1z"></path>
              </svg>
              <div className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 ring-2 ring-white">
                 <div className="h-1.5 w-1.5 rounded-full bg-gray-500"></div>
              </div>
            </div>
            <div>
              <h2 className="font-semibold text-base text-gray-900">Company structure</h2>
              <p className="text-xs text-gray-500 mt-0.5">Click to submit</p>
            </div>
          </div>
          <ChevronRight className="h-6 w-6 text-gray-300" />
        </div>

        {/* Step 5: LiveID (Disabled) */}
        <div className="flex items-center justify-between p-4 md:p-5 rounded-2xl border border-gray-200 bg-white opacity-60 cursor-not-allowed">
          <div className="flex items-center gap-4">
             <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 text-gray-400">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path fill="none" d="M0 0h24v24H0V0z"></path>
                <path d="M17.81 4.47c-.08 0-.16-.02-.23-.06C15.66 3.42 14 3 12.01 3c-1.98 0-3.86.47-5.57 1.41-.24.13-.54.04-.68-.2a.506.506 0 0 1 .2-.68C7.82 2.52 9.86 2 12.01 2c2.13 0 3.99.47 6.03 1.52.25.13.34.43.21.67a.49.49 0 0 1-.44.28zM3.5 9.72a.499.499 0 0 1-.41-.79c.99-1.4 2.25-2.5 3.75-3.27C9.98 4.04 14 4.03 17.15 5.65c1.5.77 2.76 1.86 3.75 3.25a.5.5 0 0 1-.12.7c-.23.16-.54.11-.7-.12a9.388 9.388 0 0 0-3.39-2.94c-2.87-1.47-6.54-1.47-9.4.01-1.36.7-2.5 1.7-3.4 2.96-.08.14-.23.21-.39.21zm6.25 12.07a.47.47 0 0 1-.35-.15c-.87-.87-1.34-1.43-2.01-2.64-.69-1.23-1.05-2.73-1.05-4.34 0-2.97 2.54-5.39 5.66-5.39s5.66 2.42 5.66 5.39c0 .28-.22.5-.5.5s-.5-.22-.5-.5c0-2.42-2.09-4.39-4.66-4.39s-4.66 1.97-4.66 4.39c0 1.44.32 2.77.93 3.85.64 1.15 1.08 1.64 1.85 2.42.19.2.19.51 0 .71-.11.1-.24.15-.37.15zm7.17-1.85c-1.19 0-2.24-.3-3.1-.89-1.49-1.01-2.38-2.65-2.38-4.39 0-.28.22-.5.5-.5s.5.22.5.5c0 1.41.72 2.74 1.94 3.56.71.48 1.54.71 2.54.71.24 0 .64-.03 1.04-.1.27-.05.53.13.58.41.05.27-.13.53-.41.58-.57.11-1.07.12-1.21.12zM14.91 22c-.04 0-.09-.01-.13-.02-1.59-.44-2.63-1.03-3.72-2.1a7.297 7.297 0 0 1-2.17-5.22c0-1.62 1.38-2.94 3.08-2.94s3.08 1.32 3.08 2.94c0 1.07.93 1.94 2.08 1.94s2.08-.87 2.08-1.94c0-3.77-3.25-6.83-7.25-6.83-2.84 0-5.44 1.58-6.61 4.03-.39.81-.59 1.76-.59 2.8 0 .78.07 2.01.67 3.61.1.26-.03.55-.29.64-.26.1-.55-.04-.64-.29a11.14 11.14 0 0 1-.73-3.96c0-1.2.23-2.29.68-3.24 1.33-2.79 4.28-4.6 7.51-4.6 4.55 0 8.25 3.51 8.25 7.83 0 1.62-1.38 2.94-3.08 2.94s-3.08-1.32-3.08-2.94c0-1.07-.93-1.94-2.08-1.94s-2.08.87-2.08 1.94c0 1.71.66 3.31 1.87 4.51.95.94 1.86 1.46 3.27 1.85.27.07.42.35.35.61-.05.23-.26.38-.47.38z"></path>
              </svg>
              <div className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 ring-2 ring-white">
                 <div className="h-1.5 w-1.5 rounded-full bg-gray-500"></div>
              </div>
            </div>
            <div>
              <h2 className="font-semibold text-base text-gray-900">LiveID</h2>
              <p className="text-xs text-gray-500 mt-0.5">Please complete all previous steps to proceed with LiveID</p>
            </div>
          </div>
          <ChevronRight className="h-6 w-6 text-gray-300" />
        </div>

        {/* Step 6: Upload Documents (Disabled) */}
        <div className="flex items-center justify-between p-4 md:p-5 rounded-2xl border border-gray-200 bg-white opacity-60 cursor-not-allowed">
          <div className="flex items-center gap-4">
             <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 text-gray-400">
             <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg">
                <path fill="none" d="M0 0h24v24H0z"></path>
                <path d="M18 15v3H6v-3H4v3c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-3h-2zM7 9l1.41 1.41L11 7.83V16h2V7.83l2.59 2.58L17 9l-5-5-5 5z"></path>
              </svg>
              <div className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 ring-2 ring-white">
                 <div className="h-1.5 w-1.5 rounded-full bg-gray-500"></div>
              </div>
            </div>
            <div>
              <h2 className="font-semibold text-base text-gray-900">Upload documents</h2>
              <p className="text-xs text-gray-500 mt-0.5">Please complete all previous steps to proceed</p>
            </div>
          </div>
          <ChevronRight className="h-6 w-6 text-gray-300" />
        </div>

      </div>
    </div>
  );
};

export default Verification;
