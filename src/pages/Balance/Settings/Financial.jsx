import React, { useState, useEffect } from "react";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Financial = () => {
  const navigate = useNavigate();
  
  // Form fields
  const [formData, setFormData] = useState({
    employment: "",
    income: "",
    sourceOfFunds: [],
    sourceOfWealth: []
  });

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem("financialDetails");
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setFormData(parsed.formData || formData);
    }
  }, []);

  const handleSourceOfFundsToggle = (item) => {
    setFormData(prev => ({
      ...prev,
      sourceOfFunds: prev.sourceOfFunds.includes(item)
        ? prev.sourceOfFunds.filter(s => s !== item)
        : [...prev.sourceOfFunds, item]
    }));
  };

  const handleSourceOfWealthToggle = (item) => {
    setFormData(prev => ({
      ...prev,
      sourceOfWealth: prev.sourceOfWealth.includes(item)
        ? prev.sourceOfWealth.filter(s => s !== item)
        : [...prev.sourceOfWealth, item]
    }));
  };

  const handleContinue = () => {
    // Validate required fields
    if (!formData.employment || !formData.income || 
        formData.sourceOfFunds.length === 0 || formData.sourceOfWealth.length === 0) {
      alert("Please fill in all required fields");
      return;
    }

    // Save to localStorage
    const dataToSave = {
      formData,
      completed: true
    };
    localStorage.setItem("financialDetails", JSON.stringify(dataToSave));

    // Update verification progress
    const verificationStatus = JSON.parse(localStorage.getItem("verificationStatus") || "{}");
    verificationStatus.financial = true;
    localStorage.setItem("verificationStatus", JSON.stringify(verificationStatus));

    // Navigate to Live page
    navigate('/settings/live');
  };

  const sourceOfFunds = [
    "Child Support",
    "Compensation Payments",
    "Donations",
    "Gambling",
    "Government Assistance",
    "Insurance Payments",
    "Monthly Allowances",
    "Proceeds from Business",
    "Salary",
    "Other",
  ];

  const sourceOfWealth = [
    "Crypto",
    "Dividends",
    "Inheritance",
    "Investments",
    "Sale of Real Estate",
    "Savings",
    "None",
    "Others",
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <ChevronLeft className="w-10 h-7 text-gray-700 cursor-pointer" onClick={() => navigate('/settings/verification')} />
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Financial Details
          </h1>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full w-[45%] bg-green-500 rounded-full" />
          </div>
          <p className="text-xs text-gray-500 mt-1">Progress: 45%</p>
        </div>

        {/* Employment Status */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-1">
            Employment status
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Please select your employment status
          </p>

          {["Employed", "Retired", "Self-employed", "Student", "Unemployed"].map(
            (item) => (
              <label
                key={item}
                className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg mb-2 cursor-pointer"
              >
                <input
                  type="radio"
                  name="employment"
                  checked={formData.employment === item}
                  onChange={() => setFormData(prev => ({ ...prev, employment: item }))}
                />
                <span className="text-sm">{item}</span>
              </label>
            )
          )}
        </div>

        {/* Annual Income */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-1">Annual income</h2>
          <p className="text-sm text-gray-500 mb-4">
            Expected yearly revenue gained from employment
          </p>

          {[
            "Less than 1000 EUR",
            "1000 - 5000 EUR",
            "5000 - 10 000 EUR",
            "10 000 - 50 000 EUR",
            "More than 50 000 EUR",
          ].map((item) => (
            <label
              key={item}
              className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg mb-2 cursor-pointer"
            >
              <input
                type="radio"
                name="income"
                checked={formData.income === item}
                onChange={() => setFormData(prev => ({ ...prev, income: item }))}
              />
              <span className="text-sm">{item}</span>
            </label>
          ))}
        </div>

        {/* Source of Funds */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-6">
          <h2 className="font-semibold text-gray-900 mb-1">Source of funds</h2>
          <p className="text-sm text-gray-500 mb-4">
            Funding channels through which you finance your operations
          </p>

          <div className="max-h-52 overflow-y-auto space-y-2 pr-2">
            {sourceOfFunds.map((item) => (
              <label
                key={item}
                className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg"
              >
                <input 
                  type="checkbox" 
                  checked={formData.sourceOfFunds.includes(item)}
                  onChange={() => handleSourceOfFundsToggle(item)}
                />
                <span className="text-sm">{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Source of Wealth */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8">
          <h2 className="font-semibold text-gray-900 mb-1">Source of wealth</h2>
          <p className="text-sm text-gray-500 mb-4">
            How you accumulated your overall financial status
          </p>

          <div className="max-h-52 overflow-y-auto space-y-2 pr-2">
            {sourceOfWealth.map((item) => (
              <label
                key={item}
                className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg"
              >
                <input 
                  type="checkbox" 
                  checked={formData.sourceOfWealth.includes(item)}
                  onChange={() => handleSourceOfWealthToggle(item)}
                />
                <span className="text-sm">{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Continue Button */}
        <div className="flex justify-end">
          <button 
            onClick={handleContinue}
            className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default Financial;
