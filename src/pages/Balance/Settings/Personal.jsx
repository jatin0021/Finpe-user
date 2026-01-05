import { ChevronLeft, ChevronDown, Plus, ChevronRight, X, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Personal = () => {
  const navigate = useNavigate();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [tempSelectedCountry, setTempSelectedCountry] = useState("");

  // Form fields
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    year: "",
    month: "",
    day: "",
    phone: "",
    isPEP: "No",
    isFamilyPEP: "No"
  });

  // Load saved data on mount
  useEffect(() => {
    const savedData = localStorage.getItem("personalDetails");
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setFormData(parsed.formData || formData);
      setSelectedCountries(parsed.selectedCountries || []);
    }
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleContinue = () => {
    // Validate required fields
    if (!formData.name || !formData.surname || !formData.year || !formData.month || 
        !formData.day || !formData.phone || selectedCountries.length === 0) {
      alert("Please fill in all required fields");
      return;
    }

    // Save to localStorage
    const dataToSave = {
      formData,
      selectedCountries,
      completed: true
    };
    localStorage.setItem("personalDetails", JSON.stringify(dataToSave));

    // Update verification progress
    const verificationStatus = JSON.parse(localStorage.getItem("verificationStatus") || "{}");
    verificationStatus.personalDetails = true;
    localStorage.setItem("verificationStatus", JSON.stringify(verificationStatus));

    // Navigate to Address page
    navigate('/settings/address');
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="max-w-3xl mx-auto">

        {/* ===== Header ===== */}
        <div className="flex items-center gap-2 mb-4">
          <ChevronLeft className="w-10 h-7 text-gray-600 cursor-pointer" onClick={() => navigate('/settings/verification')} />
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Personal details
          </h1>
        </div>

        {/* ===== Progress ===== */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full w-[10%] bg-green-600 rounded-full" />
          </div>
          <span className="text-sm text-gray-500">Progress: 10%</span>
        </div>

        {/* ===== Card ===== */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6">

          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Personal details
          </h2>

          {/* Name */}
          <Field label="Name *">
            <input
              placeholder="e.g. Jon"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className={inputClass}
            />
          </Field>

          {/* Surname */}
          <Field label="Surname *">
            <input
              placeholder="e.g. Snow"
              value={formData.surname}
              onChange={(e) => handleInputChange("surname", e.target.value)}
              className={inputClass}
            />
          </Field>

          {/* Date of birth */}
          <Field label="Date of birth *">
            <div className="grid grid-cols-3 gap-3">
              <Select 
                placeholder="Year" 
                value={formData.year}
                onChange={(e) => handleInputChange("year", e.target.value)}
                options={Array.from({length: 100}, (_, i) => (new Date().getFullYear() - i).toString())}
              />
              <Select 
                placeholder="Month" 
                value={formData.month}
                onChange={(e) => handleInputChange("month", e.target.value)}
                options={["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]}
              />
              <Select 
                placeholder="Day" 
                value={formData.day}
                onChange={(e) => handleInputChange("day", e.target.value)}
                options={Array.from({length: 31}, (_, i) => (i + 1).toString())}
              />
            </div>
          </Field>

          {/* Phone */}
          <Field label="Phone number *">
            <input
              placeholder="+123 456 789..."
              value={formData.phone}
              onChange={(e) => handleInputChange("phone", e.target.value)}
              className={inputClass}
            />
          </Field>

          {/* Citizenship */}
          <Field label="Citizenship *">
            {selectedCountries.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {selectedCountries.map((country, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm"
                  >
                    <span>{country}</span>
                    <X
                      size={14}
                      className="cursor-pointer hover:text-green-900"
                      onClick={() => {
                        setSelectedCountries(selectedCountries.filter((_, i) => i !== index));
                      }}
                    />
                  </div>
                ))}
              </div>
            )}
            <div
              className="flex items-center justify-between px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-500 cursor-pointer hover:bg-gray-50 transition"
              onClick={() => setIsPopupOpen(true)}
            >
              <span>Add citizenship</span>
              <Plus size={16} />
            </div>
          </Field>

          {/* PEP */}
          <RadioGroup
            label="Are you a politically exposed person?"
            value={formData.isPEP}
            onChange={(value) => handleInputChange("isPEP", value)}
          />

          <RadioGroup
            label="Are any of your family members or close associates Politically Exposed Persons (PEP's)?"
            value={formData.isFamilyPEP}
            onChange={(value) => handleInputChange("isFamilyPEP", value)}
          />

          {/* Continue */}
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

        {/* ===== Citizenship Popup ===== */}
        {isPopupOpen && (
          <div className="fixed inset-0  flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
              {/* Popup Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Select citizenship country
                </h3>
                <X
                  size={20}
                  className="text-gray-400 cursor-pointer hover:text-gray-600"
                  onClick={() => {
                    setIsPopupOpen(false);
                    setSearchQuery("");
                    setTempSelectedCountry("");
                  }}
                />
              </div>

              {/* Popup Body */}
              <div className="p-4">
                {/* Citizenship Label & Input */}
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Citizenship <span className="text-red-500">*</span>
                  </label>
                  <div
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm cursor-pointer hover:bg-gray-50 transition flex items-center justify-between"
                    onClick={() => {
                      // This will be handled by the country list below
                    }}
                  >
                    <span className={tempSelectedCountry ? "text-gray-900" : "text-gray-400"}>
                      {tempSelectedCountry || "Select country"}
                    </span>
                    <ChevronDown size={16} className="text-gray-400" />
                  </div>
                </div>

                {/* Search Input */}
                <div className="mb-3">
                  <div className="relative">
                    <Search
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      placeholder="Search for a country"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                {/* Countries Label */}
                <p className="text-xs font-medium text-gray-500 mb-2">Countries</p>

                {/* Country List */}
                <div className="max-h-64 overflow-y-auto border border-gray-200 rounded-lg">
                  {COUNTRIES.filter((country) =>
                    country.toLowerCase().includes(searchQuery.toLowerCase())
                  ).map((country, index) => (
                    <div
                      key={index}
                      className={`px-4 py-2.5 text-sm cursor-pointer transition ${
                        tempSelectedCountry === country
                          ? "bg-green-50 text-green-700 font-medium"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                      onClick={() => setTempSelectedCountry(country)}
                    >
                      {country}
                    </div>
                  ))}
                </div>
              </div>

              {/* Popup Footer */}
              <div className="p-4 border-t border-gray-200">
                <button
                  className="w-full flex items-center justify-center gap-2 px-5 py-2.5 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!tempSelectedCountry}
                  onClick={() => {
                    if (tempSelectedCountry && !selectedCountries.includes(tempSelectedCountry)) {
                      setSelectedCountries([...selectedCountries, tempSelectedCountry]);
                    }
                    setIsPopupOpen(false);
                    setSearchQuery("");
                    setTempSelectedCountry("");
                  }}
                >
                  Add
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ===== Helpers ===== */

const Field = ({ label, children }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label}
    </label>
    {children}
  </div>
);

const Select = ({ placeholder, value, onChange, options = [] }) => (
  <div className="relative">
    <select 
      className={`${inputClass} appearance-none`}
      value={value}
      onChange={onChange}
    >
      <option value="">{placeholder}</option>
      {options.map((opt, idx) => (
        <option key={idx} value={opt}>{opt}</option>
      ))}
    </select>
    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
  </div>
);

const RadioGroup = ({ label, value, onChange }) => (
  <div className="mb-4">
    <p className="text-sm font-medium text-gray-700 mb-2">{label}</p>
    <div className="grid grid-cols-2 gap-3">
      <RadioCard label="Yes" checked={value === "Yes"} onClick={() => onChange("Yes")} />
      <RadioCard label="No" checked={value === "No"} onClick={() => onChange("No")} />
    </div>
  </div>
);

const RadioCard = ({ label, checked, onClick }) => (
  <label
    className={`flex items-center gap-3 px-4 py-3 rounded-lg border cursor-pointer transition
      ${checked
        ? "border-green-500 ring-1 ring-green-500"
        : "border-gray-200 hover:bg-gray-50"
      }`}
    onClick={onClick}
  >
    <input
      type="radio"
      checked={checked}
      readOnly
      className="accent-green-600"
    />
    <span className="text-sm font-medium text-gray-900">{label}</span>
  </label>
);

/* ===== Shared input style ===== */
const inputClass =
  "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500";

/* ===== Countries List ===== */
const COUNTRIES = [
  "Afghanistan",
  "Albania",
  "Algeria",
  "American Samoa",
  "Andorra",
  "Angola",
  "Anguilla",
  "Antarctica",
  "Antigua and Barbuda",
  "Argentina",
  "Armenia",
  "Aruba",
  "Australia",
  "Austria",
  "Azerbaijan",
  "Bahamas",
  "Bahrain",
  "Bangladesh",
  "Barbados",
  "Belarus",
  "Belgium",
  "Belize",
  "Benin",
  "Bermuda",
  "Bhutan",
  "Bolivia",
  "Bosnia and Herzegovina",
  "Botswana",
  "Brazil",
  "Brunei",
  "Bulgaria",
  "Burkina Faso",
  "Burundi",
  "Cambodia",
  "Cameroon",
  "Canada",
  "Cape Verde",
  "Cayman Islands",
  "Central African Republic",
  "Chad",
  "Chile",
  "China",
  "Colombia",
  "Comoros",
  "Congo",
  "Costa Rica",
  "Croatia",
  "Cuba",
  "Cyprus",
  "Czech Republic",
  "Denmark",
  "Djibouti",
  "Dominica",
  "Dominican Republic",
  "Ecuador",
  "Egypt",
  "El Salvador",
  "Equatorial Guinea",
  "Eritrea",
  "Estonia",
  "Ethiopia",
  "Fiji",
  "Finland",
  "France",
  "Gabon",
  "Gambia",
  "Georgia",
  "Germany",
  "Ghana",
  "Greece",
  "Grenada",
  "Guatemala",
  "Guinea",
  "Guinea-Bissau",
  "Guyana",
  "Haiti",
  "Honduras",
  "Hong Kong",
  "Hungary",
  "Iceland",
  "India",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Israel",
  "Italy",
  "Jamaica",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kiribati",
  "Kuwait",
  "Kyrgyzstan",
  "Laos",
  "Latvia",
  "Lebanon",
  "Lesotho",
  "Liberia",
  "Libya",
  "Liechtenstein",
  "Lithuania",
  "Luxembourg",
  "Madagascar",
  "Malawi",
  "Malaysia",
  "Maldives",
  "Mali",
  "Malta",
  "Marshall Islands",
  "Mauritania",
  "Mauritius",
  "Mexico",
  "Micronesia",
  "Moldova",
  "Monaco",
  "Mongolia",
  "Montenegro",
  "Morocco",
  "Mozambique",
  "Myanmar",
  "Namibia",
  "Nauru",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nicaragua",
  "Niger",
  "Nigeria",
  "North Korea",
  "North Macedonia",
  "Norway",
  "Oman",
  "Pakistan",
  "Palau",
  "Palestine",
  "Panama",
  "Papua New Guinea",
  "Paraguay",
  "Peru",
  "Philippines",
  "Poland",
  "Portugal",
  "Qatar",
  "Romania",
  "Russia",
  "Rwanda",
  "Saint Kitts and Nevis",
  "Saint Lucia",
  "Saint Vincent and the Grenadines",
  "Samoa",
  "San Marino",
  "Sao Tome and Principe",
  "Saudi Arabia",
  "Senegal",
  "Serbia",
  "Seychelles",
  "Sierra Leone",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "Solomon Islands",
  "Somalia",
  "South Africa",
  "South Korea",
  "South Sudan",
  "Spain",
  "Sri Lanka",
  "Sudan",
  "Suriname",
  "Sweden",
  "Switzerland",
  "Syria",
  "Taiwan",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Timor-Leste",
  "Togo",
  "Tonga",
  "Trinidad and Tobago",
  "Tunisia",
  "Turkey",
  "Turkmenistan",
  "Tuvalu",
  "Uganda",
  "Ukraine",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Uruguay",
  "Uzbekistan",
  "Vanuatu",
  "Vatican City",
  "Venezuela",
  "Vietnam",
  "Yemen",
  "Zambia",
  "Zimbabwe"
];

export default Personal;
