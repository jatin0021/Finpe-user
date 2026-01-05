import React from "react";
import { ChevronLeft, Upload, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Documents = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <ChevronLeft className="w-10 h-7 text-gray-700 cursor-pointer" onClick={() => navigate('/settings/verification')} />
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">
            Submit documents
          </h1>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full w-[90%] bg-green-500 rounded-full" />
          </div>
          <p className="text-xs text-gray-500 mt-1">Progress: 90%</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          {/* Title */}
          <h2 className="font-semibold text-gray-900 mb-1">
            Proof of address
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Please upload a valid document confirming your residential address.
            <span className="font-medium text-gray-700">
              {" "}
              Accepted documents include:
            </span>{" "}
            bank statement, utility bill, government issued letter or rent
            agreement
          </p>

          {/* Upload Box */}
          <div className="border border-dashed border-gray-300 rounded-xl p-4 flex items-center justify-between gap-4 bg-gray-50 mb-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                <Upload className="w-5 h-5 text-gray-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Select file to Upload: Drag and drop
                </p>
                <p className="text-xs text-gray-500">
                  Formats: .pdf, .png, .jpg, .jpeg, .zip
                </p>
              </div>
            </div>

            <button className="text-sm font-medium text-gray-700 hover:text-green-600">
              Browse
            </button>
          </div>

          {/* Info */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Info className="w-4 h-4" />
            <span>
              Upload all required files to continue with verification.
            </span>
          </div>

          {/* Continue */}
          <div className="flex justify-end">
            <button className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">
              Continue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Documents;
