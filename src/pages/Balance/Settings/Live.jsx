import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Live = () => {
  const navigate = useNavigate();
  const [showVerification, setShowVerification] = useState(false);

  // Form fields
  const [formData, setFormData] = useState({
    year: "",
    month: "",
    day: ""
  });

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem("liveIdDetails");
    if (savedData) {
      const parsed = JSON.parse(savedData);
      if (parsed.completed) {
        setShowVerification(true);
      } else {
        setFormData(parsed.formData || formData);
      }
    }
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleContinue = () => {
    // Validate required fields
    if (!formData.year || !formData.month || !formData.day) {
      alert("Please fill in all required fields");
      return;
    }

    // Save to localStorage
    const dataToSave = {
      formData,
      completed: true
    };
    localStorage.setItem("liveIdDetails", JSON.stringify(dataToSave));

    // Update verification progress
    const verificationStatus = JSON.parse(localStorage.getItem("verificationStatus") || "{}");
    verificationStatus.liveId = true;
    localStorage.setItem("verificationStatus", JSON.stringify(verificationStatus));

    // Show verification screen
    setShowVerification(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="max-w-3xl mx-auto">
        
        {/* ===== Header ===== */}
        <div className="flex items-center gap-2 mb-4">
          <ChevronLeft className="w-10 h-7 text-gray-600 cursor-pointer" onClick={() => navigate('/settings/verification')} />
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Live ID</h1>
        </div>

        {/* ===== Progress ===== */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-green-600 rounded-full" style={{ width: showVerification ? '80%' : '70%' }} />
          </div>
          <span className="text-sm text-gray-500 whitespace-nowrap">
            Progress: {showVerification ? '80%' : '70%'}
          </span>
        </div>

        {/* ===== Card ===== */}
        {!showVerification ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            
            <h2 className="text-base font-semibold text-gray-900 mb-1">
              Document Expiration Date
            </h2>

            <p className="text-sm text-gray-500 mb-4">
              Provide the expiration date of the document for Raghvendra Singh
            </p>

            {/* ===== Expiry Date ===== */}
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Expiry date
            </label>

            <div className="grid grid-cols-3 gap-3 mb-6">
              <select 
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
                value={formData.year}
                onChange={(e) => handleInputChange("year", e.target.value)}
              >
                <option value="">Year</option>
                {Array.from({ length: 20 }).map((_, i) => {
                  const year = new Date().getFullYear() + i;
                  return <option key={year} value={year}>{year}</option>;
                })}
              </select>

              <select 
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
                value={formData.month}
                onChange={(e) => handleInputChange("month", e.target.value)}
              >
                <option value="">Month</option>
                {[
                  "January","February","March","April","May","June",
                  "July","August","September","October","November","December",
                ].map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>

              <select 
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
                value={formData.day}
                onChange={(e) => handleInputChange("day", e.target.value)}
              >
                <option value="">Day</option>
                {Array.from({ length: 31 }).map((_, i) => (
                  <option key={i + 1} value={i + 1}>{i + 1}</option>
                ))}
              </select>
            </div>

            {/* ===== Button ===== */}
            <div className="flex justify-end">
              <button 
                onClick={handleContinue}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition"
              >
                Continue
                <ChevronRight size={16} />
              </button>
            </div>

          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl p-8">
            
            {/* Illustration */}
            <div className="flex justify-center mb-6">
              <div className="w-64 h-40 bg-gray-100 rounded-xl flex items-center justify-center">
                <div className="flex items-center gap-4">
                  {/* Face icon */}
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full border-3 border-gray-800 bg-white flex items-center justify-center">
                      <div className="text-3xl">😊</div>
                    </div>
                  </div>
                  
                  {/* Checkmark */}
                  <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  
                  {/* Phone icon */}
                  <div className="w-12 h-20 border-3 border-gray-800 rounded-lg bg-white"></div>
                </div>
              </div>
            </div>

            {/* Title */}
            <h2 className="text-xl font-semibold text-gray-900 text-center mb-2">
              Verify your identity
            </h2>

            {/* Subtitle */}
            <p className="text-sm text-gray-500 text-center mb-8">
              It should take a few minutes
            </p>

            {/* Start verification button */}
            <button className="w-full py-3 bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition mb-3">
              Start verification
            </button>

            {/* Onfido branding */}
            <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
              <span className="font-semibold">onfido</span>
              <span>|</span>
              <span>Real Identity</span>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Live;
