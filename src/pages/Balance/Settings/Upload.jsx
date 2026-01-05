import { ChevronLeft, Upload as UploadIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Upload = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-2 mb-6">
          <ChevronLeft className="w-10 h-7 text-gray-600 cursor-pointer" onClick={() => navigate('/settings')} />
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-900">
            Uploaded documents
          </h1>
        </div>

        {/* Empty State Card */}
        <div className="bg-white border border-gray-200 rounded-xl px-6 py-6 text-center">
          <p className="text-gray-900 font-medium mb-1">
            Here you will see your uploaded files and documents.
          </p>
          <p className=" text-gray-500 mb-6">
            Add new file or document.
          </p>

          <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition">
            <UploadIcon size={16} />
            Upload
          </button>
        </div>

      </div>
    </div>
  );
};

export default Upload;
