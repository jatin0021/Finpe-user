import {
  ChevronLeft,
  ChevronRight,
  User,
  MapPin,
  Briefcase,
  CreditCard,
  Fingerprint,
  Upload,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const Verification = () => {
  const navigate = useNavigate();
  const [verificationStatus, setVerificationStatus] = useState({});

  useEffect(() => {
    const status = JSON.parse(localStorage.getItem("verificationStatus") || "{}");
    setVerificationStatus(status);
  }, []);

  // Calculate progress
  const completedSteps = Object.values(verificationStatus).filter(Boolean).length;
  const totalSteps = 5; // personal, address, services, financial, documents
  const progress = Math.round((completedSteps / totalSteps) * 100);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="max-w-2xl mx-auto">

        {/* ===== Header ===== */}
        <div className="flex items-center gap-2 mb-4">
          <ChevronLeft className="w-10 h7 text-gray-600 cursor-pointer" onClick={() => navigate('/settings')} />
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">Verification</h1>
        </div>

        {/* ===== Progress ===== */}
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-green-600 rounded-full" style={{ width: `${progress}%` }} />
          </div>
          <span className="text-sm text-gray-500">Progress: {progress}%</span>
        </div>

        {/* ===== Start Verification Card ===== */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-4">
          <div className="flex flex-col items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-lg">
              🙂
            </div>

            <div className="flex-1">
              <h2 className="font-semibold text-gray-900 mb-1">
                Fill verification information
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                Submit the required information so we can verify your business.
              </p>

              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition">
                Start Verification
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* ===== Steps ===== */}
        <div className="space-y-3">

          <Step
            icon={<User size={18} />}
            title="Personal details"
            subtitle="Please fill in the required information"
            onClick={() => navigate('/settings/personal')}
            isCompleted={verificationStatus.personalDetails}
          />

          <Step
            icon={<MapPin size={18} />}
            title="Address"
            subtitle="Please fill in the required information"
            onClick={() => navigate('/settings/address')}
            isCompleted={verificationStatus.address}
          />

          <Step
            icon={<Briefcase size={18} />}
            title="Services"
            subtitle="Please fill in the required information"
            onClick={() => navigate('/settings/services')}
            isCompleted={verificationStatus.services}
          />

          <Step
            icon={<CreditCard size={18} />}
            title="Financial details"
            subtitle="Please fill in the required information"
            onClick={() => navigate('/settings/financial')}
            isCompleted={verificationStatus.financial}
          />

          {/* LiveID Step */}
          {(() => {
            const allPreviousCompleted = verificationStatus.personalDetails && 
                                        verificationStatus.address && 
                                        verificationStatus.services && 
                                        verificationStatus.financial;
            
            return allPreviousCompleted ? (
              <Step
                icon={<Fingerprint size={18} />}
                title="LiveID"
                subtitle="Please complete LiveID verification"
                onClick={() => navigate('/settings/live')}
                isCompleted={verificationStatus.liveId}
              />
            ) : (
              <div className="bg-gray-100 border border-gray-200 rounded-xl p-4 flex items-center justify-between opacity-60 cursor-not-allowed">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center">
                    <Fingerprint size={18} className="text-gray-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-500">LiveID</p>
                    <p className="text-xs text-gray-400">
                      Please complete all previous steps to proceed with LiveID
                    </p>
                  </div>
                </div>
                <ChevronRight className="text-gray-400" />
              </div>
            );
          })()}

          <Step
            icon={<Upload size={18} />}
            title="Upload documents"
            subtitle="0/1 steps completed"
            onClick={() => navigate('/settings/documents')}
            isCompleted={verificationStatus.documents}
          />

        </div>
      </div>
    </div>
  );
};

/* ===== Reusable Step ===== */
const Step = ({ icon, title, subtitle, onClick, isCompleted }) => {
  return (
    <div 
      className={`border rounded-xl p-4 flex items-center justify-between hover:bg-gray-50 cursor-pointer ${
        isCompleted 
          ? "bg-green-50 border-green-500" 
          : "bg-white border-gray-200"
      }`} 
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
          isCompleted 
            ? "bg-green-100 text-green-700" 
            : "bg-gray-100 text-gray-700"
        }`}>
          {icon}
        </div>
        <div>
          <p className="font-medium text-gray-900">{title}</p>
          <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
      </div>
      <ChevronRight className="text-gray-400" />
    </div>
  );
};

export default Verification;
