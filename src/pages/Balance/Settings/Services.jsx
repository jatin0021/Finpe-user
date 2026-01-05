import React, { useState, useEffect } from "react";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

/* ---- All countries (alphabetical) ---- */
const COUNTRIES = [
  "Albania","Andorra","Argentina","Australia","Austria","Belgium","Brazil",
  "Bulgaria","Canada","Chile","China","Colombia","Croatia","Cyprus",
  "Czech Republic","Denmark","Estonia","Finland","France","Germany",
  "Greece","Hong Kong","Hungary","Iceland","India","Indonesia","Ireland",
  "Israel","Italy","Japan","Korea (Republic of)","Latvia","Lithuania",
  "Luxembourg","Malaysia","Malta","Mexico","Netherlands","New Zealand",
  "Norway","Poland","Portugal","Qatar","Romania","Saudi Arabia",
  "Singapore","Slovakia","Slovenia","South Africa","Spain","Sweden",
  "Switzerland","Thailand","Turkey","Ukraine","United Kingdom",
  "United States","Vietnam"
];

const CountrySelector = ({ title, description, selectedCountries = [], onToggle }) => {
  const [search, setSearch] = useState("");

  const filtered = COUNTRIES.filter(c =>
    c.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 mb-3">{description}</p>

      <input
        placeholder="Search countries"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-3 py-2 mb-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
      />

      <div className="max-h-56 overflow-y-auto border border-gray-100 rounded-lg">
        {filtered.map((country) => (
          <label
            key={country}
            className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 cursor-pointer"
          >
            <input 
              type="checkbox" 
              checked={selectedCountries.includes(country)}
              onChange={() => onToggle(country)}
            />
            {country}
          </label>
        ))}
      </div>
    </div>
  );
};

const Services = () => {
  const navigate = useNavigate();

  // Form fields
  const [formData, setFormData] = useState({
    cryptoServices: [],
    turnover: "",
    receiveCountries: [],
    sendCountries: []
  });

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem("servicesDetails");
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setFormData(parsed.formData || formData);
    }
  }, []);

  const handleCryptoServiceToggle = (service) => {
    setFormData(prev => ({
      ...prev,
      cryptoServices: prev.cryptoServices.includes(service)
        ? prev.cryptoServices.filter(s => s !== service)
        : [...prev.cryptoServices, service]
    }));
  };

  const handleTurnoverChange = (value) => {
    setFormData(prev => ({ ...prev, turnover: value }));
  };

  const handleCountryToggle = (country, type) => {
    const field = type === 'receive' ? 'receiveCountries' : 'sendCountries';
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(country)
        ? prev[field].filter(c => c !== country)
        : [...prev[field], country]
    }));
  };

  const handleContinue = () => {
    // Validate required fields
    if (formData.cryptoServices.length === 0 || !formData.turnover || 
        formData.receiveCountries.length === 0 || formData.sendCountries.length === 0) {
      alert("Please fill in all required fields");
      return;
    }

    // Save to localStorage
    const dataToSave = {
      formData,
      completed: true
    };
    localStorage.setItem("servicesDetails", JSON.stringify(dataToSave));

    // Update verification progress
    const verificationStatus = JSON.parse(localStorage.getItem("verificationStatus") || "{}");
    verificationStatus.services = true;
    localStorage.setItem("verificationStatus", JSON.stringify(verificationStatus));

    // Navigate to Financial page
    navigate('/settings/financial');
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <ChevronLeft className="w-10 h-7 text-gray-600 cursor-pointer" onClick={() => navigate('/settings/verification')} />
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Intended use
          </h1>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full w-[30%] bg-green-500 rounded-full" />
          </div>
          <p className="text-xs text-gray-500 mt-1">Progress: 30%</p>
        </div>

        {/* Crypto services */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
          <h3 className="font-semibold text-gray-900 mb-1">
            Crypto services you anticipate to use
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Payment services your business will use – you may select more than one
          </p>

          <label className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 py-3 mb-3 cursor-pointer">
            <input 
              type="checkbox" 
              checked={formData.cryptoServices.includes("Buy and sell cryptocurrencies")}
              onChange={() => handleCryptoServiceToggle("Buy and sell cryptocurrencies")}
            />
            Buy and sell cryptocurrencies
          </label>

          <label className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 py-3 cursor-pointer">
            <input 
              type="checkbox" 
              checked={formData.cryptoServices.includes("Payments online")}
              onChange={() => handleCryptoServiceToggle("Payments online")}
            />
            Payments online
          </label>
        </div>

        {/* Turnover */}
        <div className="bg-white border border-gray-200 rounded-xl p-5 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">
            Select expected turnover using CoinGate services
          </h3>

          {[
            "Less than 10,000 EUR",
            "10,000 to 100,000 EUR",
            "100,000 to 1,000,000 EUR",
            "More than 1,000,000 EUR"
          ].map((item) => (
            <label
              key={item}
              className="flex items-center gap-3 border border-gray-200 rounded-lg px-4 py-3 mb-3 cursor-pointer"
            >
              <input 
                type="radio" 
                name="turnover" 
                checked={formData.turnover === item}
                onChange={() => handleTurnoverChange(item)}
              />
              {item}
            </label>
          ))}
        </div>

        {/* Countries receive */}
        <CountrySelector
          title="Countries you anticipate to receive funds from"
          description="Countries you anticipate to receive funds from to buy or sell crypto – you may select more than one country"
          selectedCountries={formData.receiveCountries}
          onToggle={(country) => handleCountryToggle(country, 'receive')}
        />

        {/* Countries send */}
        <div className="mt-6">
          <CountrySelector
            title="Countries you anticipate to send funds to"
            description="Countries you anticipate to send funds to after selling crypto – you may select more than one country"
            selectedCountries={formData.sendCountries}
            onToggle={(country) => handleCountryToggle(country, 'send')}
          />
        </div>

        {/* Continue */}
        <div className="flex justify-end mt-6">
          <button 
            onClick={handleContinue}
            className="flex items-center gap-2 px-6 py-2 rounded-lg bg-green-600 text-white text-sm hover:bg-green-700"
          >
            Continue
          </button>
        </div>

      </div>
    </div>
  );
};

export default Services;

