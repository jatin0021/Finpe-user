import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Address = () => {
  const navigate = useNavigate();

  // Form fields
  const [formData, setFormData] = useState({
    street: "",
    houseNumber: "",
    city: "",
    postalCode: "",
    country: "India"
  });

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem("addressDetails");
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setFormData(parsed.formData || formData);
    }
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleContinue = () => {
    // Validate required fields
    if (!formData.street || !formData.city || !formData.postalCode) {
      alert("Please fill in all required fields");
      return;
    }

    // Save to localStorage
    const dataToSave = {
      formData,
      completed: true
    };
    localStorage.setItem("addressDetails", JSON.stringify(dataToSave));

    // Update verification progress
    const verificationStatus = JSON.parse(localStorage.getItem("verificationStatus") || "{}");
    verificationStatus.address = true;
    localStorage.setItem("verificationStatus", JSON.stringify(verificationStatus));

    // Navigate to Services page
    navigate('/settings/services');
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="max-w-3xl mx-auto">

        {/* ===== Header ===== */}
        <div className="flex items-center gap-2 mb-4">
          <ChevronLeft className="w-10 h-7 text-gray-600 cursor-pointer" onClick={() => navigate('/settings/verification')} />
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Address</h1>
        </div>

        {/* ===== Progress ===== */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full w-[20%] bg-green-600 rounded-full" />
          </div>
          <span className="text-sm text-gray-500">Progress: 20%</span>
        </div>

        {/* ===== Card ===== */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6">

          <h2 className="text-lg font-semibold text-gray-900 mb-1">
            Residential address
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Address of the location you are currently residing in
          </p>

          {/* Street */}
          <Field label="Street *">
            <input
              placeholder="Address line 1"
              value={formData.street}
              onChange={(e) => handleInputChange("street", e.target.value)}
              className={inputClass}
            />
          </Field>

          {/* House & flat */}
          <Field label="House and flat number">
            <input
              placeholder="Address line 2"
              value={formData.houseNumber}
              onChange={(e) => handleInputChange("houseNumber", e.target.value)}
              className={inputClass}
            />
          </Field>

          {/* City */}
          <Field label="City *">
            <input
              placeholder="Enter city"
              value={formData.city}
              onChange={(e) => handleInputChange("city", e.target.value)}
              className={inputClass}
            />
          </Field>

          {/* Postal Code */}
          <Field label="Postal Code *">
            <input
              placeholder="Enter postal code"
              value={formData.postalCode}
              onChange={(e) => handleInputChange("postalCode", e.target.value)}
              className={inputClass}
            />
          </Field>

          {/* Country */}
          <Field label="Country *">
            <input
              value={formData.country}
              disabled
              className={`${inputClass} bg-gray-50 text-gray-700 cursor-not-allowed`}
            />
          </Field>
        </div>

        {/* ===== Continue Button ===== */}
        <div className="flex justify-end mt-6">
          <button 
            onClick={handleContinue}
            className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition"
          >
            Continue
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

/* ===== Reusable Field Wrapper ===== */
const Field = ({ label, children }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label}
    </label>
    {children}
  </div>
);

/* ===== Shared input styles ===== */
const inputClass =
  "w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500";

export default Address;
