import {
  ShieldCheck,
  FileText,
  Download,
  BadgeCheck,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const navigate = useNavigate();

  const settingsItems = [
    {
      title: "Security",
      description: "Protect your account",
      icon: ShieldCheck,
      onClick: () => navigate("/settings/security"),
    },
    {
      title: "Uploaded documents",
      description: "All documents you uploaded",
      icon: FileText,
      onClick: () => navigate("/settings/upload"),
    },
    {
      title: "Download reports",
      description: "Access CoinGate monthly service reports",
      icon: Download,
      onClick: () => navigate("/settings/download"),
    },
    {
      title: "Verification",
      description: "Submit and review your verification data",
      icon: BadgeCheck,
      onClick: () => navigate("/settings/verification"),
    },
  ];

  return (
    <div className="max-w-4xl space-y-6 mx-auto p-6">

      {/* ===== Title ===== */}
      <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-900">
        Settings
      </h1>

      {/* ===== Settings List ===== */}
      <div className="space-y-3">
        {settingsItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={index}
              onClick={item.onClick}
              className="w-full flex items-center justify-between bg-white border border-gray-200 rounded-xl p-4 hover:bg-gray-50 transition text-left"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gray-700" />
                </div>

                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {item.title}
                  </p>
                  <p className="text-sm text-gray-500">
                    {item.description}
                  </p>
                </div>
              </div>

              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Settings;
