import { useState } from "react";
import { ChevronLeft, ShieldCheck, Trash2, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Security = () => {
  const navigate = useNavigate();
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [show2FAModal, setShow2FAModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <ChevronLeft className="w-10 h-7 text-gray-600 cursor-pointer" onClick={() => navigate('/settings')} />
          <h1 className="text-2xl md:text-3xl lg:text-4xl  font-semibold text-gray-900">Security</h1>
        </div>

        {/* 2FA Card */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <h3 className="font-medium text-gray-900">
                Two-factor authentication
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Adds another layer of security to your account (Recommended to turn on),
                please note we support only <span className="font-medium">Google Authenticator</span>
              </p>
            </div>

            {/* Toggle */}
            <button
              onClick={() => setShow2FAModal(true)}
              className={`w-12 h-8 flex items-center rounded-full p-1 transition ${
                twoFAEnabled ? "bg-green-600" : "bg-gray-300"
              }`}
            >
              <span
                className={`bg-white w-6 h-6 rounded-full shadow transform transition ${
                  twoFAEnabled ? "translate-x-5" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* Social Accounts */}
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <h3 className="font-medium text-gray-900 mb-1">Social accounts</h3>
          <p className="text-sm text-gray-500 mb-4">
            Adds another layer of security to your account (Recommended to turn on)
          </p>

          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <Trash2 className="w-4 h-4 text-gray-400 cursor-pointer" />
              <span className="text-sm text-gray-700">Google account</span>
            </div>

            <div className="flex items-center gap-4">
              <Trash2 className="w-4 h-4 text-gray-400 cursor-pointer" />
              <span className="text-sm text-gray-700">Facebook account</span>
            </div>
          </div>
        </div>
      </div>

      {/* ================= 2FA MODAL ================= */}
      {show2FAModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
          <div className="bg-white w-full max-w-md rounded-xl shadow-lg relative p-6">

            {/* Close */}
            <button
              onClick={() => setShow2FAModal(false)}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
            >
              <X size={18} />
            </button>

            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Change 2FA Status
            </h2>

            {/* Step 1 */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-900 mb-1">
                1. Scan QR code with your app
              </p>
              <p className="text-sm text-gray-500 mb-3">
                Scan QR code shown below with Google Authenticator (download iOS or Android)
                or any other two-factor authentication application.
                If you can't scan QR code use this code instead.
              </p>

              <div className="flex justify-center">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=coingate-2fa"
                  alt="QR Code"
                  className="border p-2"
                />
              </div>
            </div>

            {/* Step 2 */}
            <div className="mb-6">
              <p className="text-sm font-medium text-gray-900 mb-1">
                2. Enter six-digit code from your app
              </p>
              <p className="text-sm text-gray-500 mb-3">
                After scanning QR code, the application will display a 6 digit code
                that you can enter below.
              </p>

              <input
                type="text"
                placeholder="Enter code"
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setShow2FAModal(false)}
                className="flex-1 py-2 rounded-lg border border-gray-200 text-sm text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  setTwoFAEnabled(true);
                  setShow2FAModal(false);
                }}
                className="flex-1 py-2 rounded-lg bg-green-600 text-white text-sm hover:bg-green-700"
              >
                Enable 2FA
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Security;
