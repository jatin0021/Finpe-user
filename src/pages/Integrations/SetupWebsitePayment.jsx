import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight,
  Check,
  Plus,
  Download,
  Info
} from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const SolutionCard = ({ title, description, value, selectedValue, onSelect }) => {
  const isSelected = selectedValue === value;
  
  return (
    <div 
      onClick={() => onSelect(value)}
      className={`relative p-6 border rounded-xl cursor-pointer transition-all h-full flex flex-col gap-4
        ${isSelected 
          ? 'border-green-500 bg-white ring-1 ring-green-500 shadow-sm' 
          : 'border-gray-200 bg-white hover:border-gray-300'
        }
      `}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className={`font-semibold text-base ${isSelected ? 'text-gray-900' : 'text-gray-900'}`}>
          {title}
        </h3>
      </div>
      
      <p className="text-sm text-gray-500 leading-relaxed">
        {description}
      </p>

       <div className={`absolute left-4 top-6 w-5 h-5 rounded-full border flex items-center justify-center transition-colors
            ${isSelected ? 'border-green-600' : 'border-gray-300'}
        `}>
            {isSelected && <div className="w-2.5 h-2.5 bg-green-600 rounded-full" />}
        </div>
    </div>
  );
};

const Card = ({ title, description, value, selectedValue, onSelect }) => {
    const isSelected = selectedValue === value;
    return (
        <div 
            onClick={() => onSelect(value)}
            className={`flex gap-4 p-6 border rounded-xl cursor-pointer transition-all h-[240px]
                ${isSelected 
                ? 'border-green-500 bg-green-50/10 ring-1 ring-green-500' 
                : 'border-gray-200 bg-white hover:border-gray-300'
                }
            `}
        >
            <div className={`shrink-0 w-5 h-5 mt-1 rounded-full border flex items-center justify-center transition-colors
                ${isSelected ? 'border-green-600' : 'border-gray-300'}
            `}>
                {isSelected && <div className="w-2.5 h-2.5 bg-green-600 rounded-full" />}
            </div>
            
            <div className="space-y-2">
                <h3 className="font-semibold text-gray-900">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-normal">
                    {description}
                </p>
                 {value === 'plugin' && (
                    <p className="text-sm text-gray-500 mt-2">
                        Supported platforms: Woo, PrestaShop, Magento, WHMCS, OpenCart, Wix, Shopware, and eshoprent.
                    </p>
                 )}
            </div>
        </div>
    );
}

const PluginOption = ({ label, value, selectedValue, onSelect }) => {
    const isSelected = selectedValue === value;
    return (
        <div 
            onClick={() => onSelect(value)}
            className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-all
                ${isSelected 
                ? 'border-green-500 bg-white ring-1 ring-green-500' 
                : 'border-gray-200 bg-white hover:border-gray-300'
                }
            `}
        >
            <div className={`shrink-0 w-5 h-5 rounded-full border flex items-center justify-center transition-colors
                ${isSelected ? 'border-green-600' : 'border-gray-300'}
            `}>
                {isSelected && <div className="w-2.5 h-2.5 bg-green-600 rounded-full" />}
            </div>
            
            <span className={`text-lg font-semibold ${
                value === 'wix' ? 'font-sans italic font-extrabold' : 
                value === 'magento' ? 'text-orange-600' :
                value === 'whmcs' ? 'text-green-700 tracking-tighter' :
                value === 'opencart' ? 'text-blue-500' : 
                value === 'shopware' ? 'text-blue-600' : 
                value === 'woo' ? 'text-green-800 font-serif' : 
                'text-gray-900'
            }`}>
                {label}
            </span>
        </div>
    );
};

const SetupWebsitePayment = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [step, setStep] = useState(1); // 1: Solution, 2: Plugin, 3: API Key
  const [selectedSolution, setSelectedSolution] = useState('plugin'); // 'plugin' | 'api' | 'button'
  const [selectedPlugin, setSelectedPlugin] = useState(null);
  
  // Form State
  const [title, setTitle] = useState('');
  const [whitelistedIp, setWhitelistedIp] = useState('');
  const [displayHeader, setDisplayHeader] = useState(false);
  const [underpaidCoverPct, setUnderpaidCoverPct] = useState('');
  const [paidNotifications, setPaidNotifications] = useState(false);
  const [callbackFormat, setCallbackFormat] = useState('form'); // 'form' | 'json'

  useEffect(() => {
    const solution = searchParams.get('solution');
    if (solution) {
        if (solution === 'api-integration') setSelectedSolution('api');
        else if (solution === 'payment-button') setSelectedSolution('button');
        else setSelectedSolution('plugin');
    }
  }, [searchParams]);

  const handleNext = () => {
    if (step === 1) {
        if (selectedSolution === 'plugin') {
            setStep(2);
        } else {
            setStep(3); // Skip plugin step for API/Button
        }
    } else if (step === 2) {
        setStep(3);
    }
  };

  const handleBack = () => {
    if (step === 1) {
        navigate('/merchant-tools');
    } else if (step === 2) {
        setStep(1);
    } else if (step === 3) {
        if (selectedSolution === 'plugin') {
            setStep(2);
        } else {
            setStep(1);
        }
    }
  };

  const getStepStatus = (stepIndex) => {
    if (step === stepIndex) return 'active';
    if (step > stepIndex) return 'completed';
    return 'pending';
  };

  return (
    <div className="p-6 max-w-[920px] mx-auto space-y-8 pb-32">
      
      {/* Header with Back Button */}
      <button 
        onClick={handleBack}
        className="flex items-center gap-2 text-2xl md:text-3xl font-semibold text-gray-900 hover:text-gray-700 transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-8 h-8 -ml-2" />
        {step === 1 ? 'Solution' : step === 2 ? 'Plugin' : 'API key'}
      </button>

      {/* Stepper */}
      <div className="flex flex-col md:flex-row w-full px-4 mb-8">
        {[
            { id: 1, label: 'Solution' },
            { id: 2, label: 'Plugin' },
            { id: 3, label: 'API key' }
        ].map((s, index, arr) => {
            const isFirst = index === 0;
            const isLast = index === arr.length - 1;
            const isCurrent = step === s.id;
            const isCompleted = step > s.id;

            return (
                <div 
                    key={s.id} 
                    className="group flex w-full md:flex-col md:space-y-4"
                    data-current={isCurrent}
                    data-completed={isCompleted}
                >
                    <div className="relative min-h-full w-3 md:h-3 md:min-h-0 md:w-full">
                        <div className={`absolute left-[5px] h-full w-0.5 bg-gray-900 md:left-0 md:top-[5px] md:h-0.5 md:w-full
                            group-first:top-[50%] group-first:h-[50%] group-last:h-[50%]
                            md:group-first:top-[5px] md:group-first:h-0.5 md:group-last:h-0.5
                        `} />
                        <div className={`absolute h-3 w-3 rounded-full top-[calc(50%-6px)] bg-gray-400
                            md:top-0
                            md:group-first:left-0
                            md:group-last:left-auto md:group-last:right-0
                            md:left-[calc(50%-6px)]
                            group-data-[completed=true]:bg-green-700
                            group-data-[current=true]:bg-green-700
                            ring-offset-2 group-data-[current=true]:ring-2 group-data-[current=true]:ring-green-500
                        `} />
                    </div>
                    <div className={`my-2 ml-4 h-fit text-sm font-medium text-gray-500
                        md:ml-0
                        md:group-first:mr-4 md:group-first:text-left
                        md:group-last:ml-4 md:group-last:text-right
                        md:text-center
                        group-data-[current=true]:text-gray-900 group-data-[current=true]:font-semibold
                    `}>
                        {s.label}
                    </div>
                </div>
            );
        })}
      </div>

      {/* Content Card */}
      <div className={`bg-white border border-gray-200 rounded-2xl p-6 md:p-8 space-y-6 ${step === 3 ? '' : 'min-h-[400px]'}`}>
         
         {/* Step 1 Content */}
         {step === 1 && (
             <>
                <h2 className="text-lg font-semibold text-gray-900">Pick a solution that fits your needs</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    <Card title="Plugin" description="If you use a third-party website builder, this easy-to-install solution is perfect for you." value="plugin" selectedValue={selectedSolution} onSelect={setSelectedSolution} />
                    <Card title="API integration" description="For companies that sell high-volume products and use custom build websites. Requires programming knowledge." value="api" selectedValue={selectedSolution} onSelect={setSelectedSolution} />
                    <Card title="Payment button" description="Perfect for smaller websites, easy to integrate." value="button" selectedValue={selectedSolution} onSelect={setSelectedSolution} />
                </div>
             </>
         )}

         {/* Step 2 Content */}
         {step === 2 && (
             <>
                <h2 className="text-lg font-semibold text-gray-900">Select a plugin</h2>
                <div className="flex flex-col gap-3 max-w-[600px]">
                    {['WIX', 'Magento 2', 'WHMCS', 'opencart', 'shopware', 'Woo', 'eshoprent'].map(opt => (
                        <PluginOption 
                            key={opt}
                            label={opt} 
                            value={opt.toLowerCase().replace(' ', '')} 
                            selectedValue={selectedPlugin} 
                            onSelect={setSelectedPlugin} 
                        />
                    ))}
                </div>
             </>
         )}

         {/* Step 3 Content (Form) */}
         {step === 3 && (
            <div className="space-y-8">
                <h2 className="text-lg font-semibold text-gray-900">Settings</h2>
                
                <div className="space-y-6">
                    <h4 className="font-semibold text-sm text-gray-900">Configure your integration</h4>
                    
                    {/* Title Input */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-900">Title <span className="text-red-500">*</span></label>
                        <input 
                            type="text" 
                            placeholder="Enter title"
                            className="w-full h-[42px] px-4 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 hover:border-gray-300 transition-colors"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    {/* Whitelisted IP */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-900">Whitelisted IP addresses</label>
                        <div className="flex gap-2">
                            <input 
                                type="text" 
                                placeholder="127.0.0.1"
                                className="flex-1 h-[42px] px-4 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 hover:border-gray-300 transition-colors"
                                value={whitelistedIp}
                                onChange={(e) => setWhitelistedIp(e.target.value)}
                            />
                            <button className="h-[42px] px-4 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors flex items-center gap-2 cursor-pointer">
                                <Plus className="w-4 h-4" />
                                Add
                            </button>
                        </div>
                    </div>

                    {/* Switch: Display header title */}
                    <div className="p-4 border border-gray-200 rounded-2xl flex items-center justify-between">
                        <label className="text-sm font-semibold text-gray-900">Display header title on invoice</label>
                        <button 
                            onClick={() => setDisplayHeader(!displayHeader)}
                            className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${displayHeader ? 'bg-green-600' : 'bg-gray-200'}`}
                        >
                            <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${displayHeader ? 'translate-x-5' : 'translate-x-0'}`} />
                        </button>
                    </div>

                    <div className="pt-2 space-y-6">
                        <h4 className="font-semibold text-sm text-gray-900">Advanced options</h4>

                        {/* Underpaid cover pct */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-900">Underpaid cover percentage (%)</label>
                            <input 
                                type="number" 
                                className="w-full h-[42px] px-4 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-green-500 hover:border-gray-300 transition-colors"
                                value={underpaidCoverPct}
                                onChange={(e) => setUnderpaidCoverPct(e.target.value)}
                            />
                        </div>

                        {/* Switch: Paid Notifications */}
                        <div className="p-4 border border-gray-200 rounded-2xl flex items-center justify-between">
                            <div className="space-y-1">
                                <div className="text-sm font-semibold text-gray-900">Paid notifications</div>
                                <div className="text-sm text-gray-500">Send a notification each time a payment is received with this app.</div>
                            </div>
                            <button 
                                onClick={() => setPaidNotifications(!paidNotifications)}
                                className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${paidNotifications ? 'bg-green-600' : 'bg-gray-200'}`}
                            >
                                <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${paidNotifications ? 'translate-x-5' : 'translate-x-0'}`} />
                            </button>
                        </div>

                        {/* Callback Format */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-900">Callback format</label>
                            <div className="flex flex-col md:flex-row gap-4">
                                
                                {/* Form Encoding Option */}
                                <div 
                                    onClick={() => setCallbackFormat('form')}
                                    className={`flex-1 p-3 border rounded-xl flex items-start gap-3 cursor-pointer transition-all
                                        ${callbackFormat === 'form' ? 'border-green-500 bg-gray-50/50' : 'border-gray-200 hover:border-gray-300'}
                                    `}
                                >
                                    <div className={`w-5 h-5 rounded-full border mt-0.5 flex items-center justify-center shrink-0
                                        ${callbackFormat === 'form' ? 'border-green-600' : 'border-gray-400'}
                                    `}>
                                        {callbackFormat === 'form' && <div className="w-2.5 h-2.5 bg-green-600 rounded-full" />}
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold text-gray-900">Form encoding</div>
                                        <div className="text-sm text-gray-500">application/x-www-form-urlencoded</div>
                                    </div>
                                </div>

                                {/* JSON Option */}
                                <div 
                                    onClick={() => setCallbackFormat('json')}
                                    className={`flex-1 p-3 border rounded-xl flex items-start gap-3 cursor-pointer transition-all
                                        ${callbackFormat === 'json' ? 'border-green-500 bg-gray-50/50' : 'border-gray-200 hover:border-gray-300'}
                                    `}
                                >
                                    <div className={`w-5 h-5 rounded-full border mt-0.5 flex items-center justify-center shrink-0
                                        ${callbackFormat === 'json' ? 'border-green-600' : 'border-gray-400'}
                                    `}>
                                        {callbackFormat === 'json' && <div className="w-2.5 h-2.5 bg-green-600 rounded-full" />}
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold text-gray-900">JSON</div>
                                        <div className="text-sm text-gray-500">application/json</div>
                                    </div>
                                </div>

                            </div>
                            <p className="text-sm text-gray-500">Please select "Form encoding" if you are planning on using one of our plugins.</p>
                        </div>

                    </div>
                </div>
            </div>
         )}

      </div>

      {/* Footer Buttons */}
      <div className="flex items-center justify-between pt-4">
        {step !== 3 && (
            <button 
                onClick={handleBack}
                className="px-6 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2 cursor-pointer"
            >
                <ChevronLeft className="w-4 h-4" />
                Back
            </button>
        )}
        
        {step !== 3 && (
            <button 
                onClick={handleNext}
                className="px-8 py-2.5 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors flex items-center gap-2 shadow-lg shadow-green-200 ml-auto cursor-pointer"
            >
                Next
                <ChevronRight className="w-4 h-4" />
            </button>
        )}
      </div>

      {/* Step 3: Different Footer / FAB */}
      {step === 3 && (
        <>
            <div className="flex items-center justify-between pt-4">
                 <button 
                    onClick={handleBack}
                    className="px-6 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2 cursor-pointer"
                >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                </button>
            </div>
            
            {/* FAB for Save/Download */}
            <button className="fixed bottom-6 right-6 w-14 h-14 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-105 z-50 cursor-pointer">
                <Download className="w-6 h-6" />
            </button>
        </>
      )}

    </div>
  );
};

export default SetupWebsitePayment;
