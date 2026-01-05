import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";

/* ===== ALL COUNTRIES (ALPHABETICAL) ===== */
const COUNTRIES = [
  "Afghanistan","Albania","Algeria","Andorra","Angola","Argentina","Armenia",
  "Australia","Austria","Azerbaijan","Bahamas","Bahrain","Bangladesh","Barbados",
  "Belgium","Belize","Benin","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana",
  "Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon","Canada",
  "Chile","China","Colombia","Costa Rica","Croatia","Cuba","Cyprus","Czech Republic",
  "Denmark","Dominican Republic","Ecuador","Egypt","El Salvador","Estonia","Finland",
  "France","Germany","Greece","Hungary","Iceland","India","Indonesia","Ireland",
  "Israel","Italy","Japan","Kenya","Latvia","Lithuania","Luxembourg","Malaysia",
  "Malta","Mexico","Netherlands","New Zealand","Nigeria","Norway","Pakistan","Peru",
  "Philippines","Poland","Portugal","Qatar","Romania","Saudi Arabia","Singapore",
  "Slovakia","Slovenia","South Africa","South Korea","Spain","Sweden","Switzerland",
  "Thailand","Turkey","Ukraine","United Arab Emirates","United Kingdom","United States",
  "Vietnam","Zimbabwe"
];

const BusinessRegistrationCountry = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredCountries = COUNTRIES.filter(country =>
    country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="relative">
      {/* ===== LABEL ===== */}
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Business registration country
      </label>

      {/* ===== SELECT FIELD ===== */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white hover:border-green-500 focus:ring-2 focus:ring-green-500"
      >
        <span className={value ? "text-gray-900" : "text-gray-400"}>
          {value || "Select business registration country"}
        </span>
        <ChevronDown className="w-4 h-4 text-gray-400" />
      </button>

      {/* ===== DROPDOWN ===== */}
      {open && (
        <div className="absolute z-50 mt-2 w-full bg-white border border-gray-200 rounded-lg shadow-lg">
          
          {/* SEARCH */}
          <div className="p-2 border-b">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-2 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search for a country"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          {/* COUNTRY LIST */}
          <div className="max-h-56 overflow-y-auto">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country) => (
                <div
                  key={country}
                  onClick={() => {
                    onChange(country);
                    setOpen(false);
                    setSearch("");
                  }}
                  className="px-4 py-2 text-sm cursor-pointer hover:bg-green-50 text-left"
                >
                  {country}
                </div>
              ))
            ) : (
              <div className="px-4 py-3 text-sm text-gray-500">
                No countries found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BusinessRegistrationCountry;
