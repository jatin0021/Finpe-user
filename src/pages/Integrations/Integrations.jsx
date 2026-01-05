import React from 'react';
import { 
  Plus, 
  Bitcoin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const IntegrationCard = ({ title, description, buttonText, onClick }) => (
    <div className="flex flex-col h-full">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-6 flex-1 text-sm leading-relaxed">
            {description}
        </p>
        <button 
            onClick={onClick}
            className="flex items-center gap-2 px-4 py-2 bg-green-50 hover:bg-green-100 text-green-700 font-medium rounded-xl text-sm transition-colors w-max mt-auto cursor-pointer"
        >
            <Plus className="w-4 h-4" />
            {buttonText}
        </button>
    </div>
);

const Integrations = () => {
  const navigate = useNavigate();
  
  return (
    <div className="p-6 max-w-[920px] mx-auto space-y-6">
      <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Integrations</h1>

      {/* Main Banner Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-8 md:p-10 space-y-12">
        
        {/* Top Section: "Setup website payments" */}
        <div className="flex flex-col md:flex-row gap-10 items-start">
            <div className="flex-1 space-y-4">
                <h2 className="text-4xl font-semibold text-gray-900">Setup website payments</h2>
                <p className="text-gray-600 text-base leading-relaxed">
                    In order to receive money from your customers, we kindly ask you to help us identify your business. Don't worry, if you encounter any difficulties, we will be there to assist you every step of the way.
                </p>
            </div>
            {/* Illustration */}
            <div className="flex-1 flex justify-center md:justify-end">
                 <div className="w-[180px] h-[180px] bg-amber-500 rounded-full flex items-center justify-center relative shadow-lg">
                    <Bitcoin className="w-24 h-24 text-white" strokeWidth={2.5} />
                    {/* Subtle shine effect */}
                    <div className="absolute top-0 right-0 w-full h-full rounded-full bg-gradient-to-tr from-transparent via-white/10 to-transparent" />
                 </div>
            </div>
        </div>

        {/* Bottom Grid: Options */}
        <div className="grid md:grid-cols-3 gap-8">
            <IntegrationCard 
                title="Plugins"
                description="If you use third party website builder this easy to install solution for you. Supported platforms: Woo, PrestaShop, Magento, WHMOS, Opencart, Wix, Shopware, eshoprent."
                buttonText="Add plugin"
                onClick={() => navigate('/merchant-tools/setup-website-payment?solution=plugin')}
            />
            <IntegrationCard 
                title="API integration"
                description="For companies that sell high-volume products and use custom build websites. Requires programming knowledge."
                buttonText="Add API integration"
                onClick={() => navigate('/merchant-tools/setup-website-payment?solution=api-integration')}
            />
             <div className="flex-1">
                 <IntegrationCard 
                    title="Payment button"
                    description="Perfect for smaller websites, easy to integrate."
                    buttonText="Add payment button"
                    onClick={() => navigate('/merchant-tools/setup-website-payment?solution=payment-button')}
                />
             </div>
        </div>

      </div>
    </div>
  );
};

export default Integrations;
