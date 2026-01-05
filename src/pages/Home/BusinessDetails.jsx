import { useState } from "react";
import { Mail, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import BusinessRegistrationCountry from "./BusinessRegistrationCountry";

const BusinessDetails = () => {
  const navigate = useNavigate();
  const [businessName, setBusinessName] = useState("");
  const [country, setCountry] = useState("");
  const [agreed, setAgreed] = useState(false);

  const isFormValid = businessName.trim() !== "" && country !== "" && agreed;

  const handleCreateAccount = () => {
    if (isFormValid) {
      // 1. Get existing businesses
      const existingBusinesses = JSON.parse(localStorage.getItem("allBusinesses") || "[]");
      
      // 2. Add new business if not already there
      if (!existingBusinesses.includes(businessName)) {
        existingBusinesses.push(businessName);
        localStorage.setItem("allBusinesses", JSON.stringify(existingBusinesses));
      }

      // 3. Set as active business
      localStorage.setItem("businessName", businessName);
      
      // Notify other components
      window.dispatchEvent(new Event("businessUpdated"));
      navigate("/verification");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">

      {/* ===== Logo ===== */}
      <div className="absolute top-6 left-6 flex gap-2">
        <span className="text-xl font-bold text-green-600">FinPE</span>
      </div>

      {/* ===== Card ===== */}
      <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
        
        {/* Icon */}
        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-6">
          <Mail className="w-6 h-6 text-gray-600" />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Fill in business details
        </h2>

        <p className="text-gray-500 mb-8 leading-relaxed">
          You’re one step away from accessing a global market and taking your
          business to the next level.
        </p>

        {/* Business name */}
        <div className="mb-5">
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Business legal name
          </label>
          <input
            type="text"
            placeholder="e.g. Your Corporation"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-shadow"
          />
        </div>

        {/* ✅ Business registration country (CUSTOM DROPDOWN) */}
        <div className="mb-5">
          <BusinessRegistrationCountry value={country} onChange={setCountry} />
        </div>

        {/* Terms */}
        <div className="flex items-start gap-3 mb-8 text-sm text-gray-600">
          <input 
            type="checkbox" 
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500" 
          />
          <p className="leading-snug">
            I agree to{" "}
            <span className="text-green-600 cursor-pointer hover:underline font-medium">
              FinPe’s General Terms and Conditions
            </span>{" "}
            and confirm I have read and understood the{" "}
            <span className="text-green-600 cursor-pointer hover:underline font-medium">
              Privacy Policy
            </span>
            .
          </p>
        </div>

        {/* Button */}
        <button
          onClick={handleCreateAccount}
          disabled={!isFormValid}
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
            isFormValid 
              ? "bg-green-600 text-white hover:bg-green-700 shadow-md hover:shadow-lg translate-y-0"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          Create account
          <ChevronDown className="rotate-[-90deg] w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default BusinessDetails;
