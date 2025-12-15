import { UploadCloud } from "lucide-react";

export default function UploadDropzone({
  isDragging,
  handleDragOver,
  handleDragLeave,
  handleDrop,
  onClick,
}) {
  return (
    <label
      htmlFor="fileInput"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        flex flex-col items-center justify-center 
        border-2 border-dashed rounded-xl 
        p-6 mt-4 cursor-pointer transition-all
        ${
          isDragging ? "border-blue-500 bg-blue-50" : "border-gray-300 bg-white"
        }
        hover:border-blue-400
      `}
    >
      <UploadCloud size={40} className="text-gray-600" />

      <p className="mt-3 font-medium text-gray-700 text-center">
        {isDragging ? "Drop file here" : "Drop file here or click to upload"}
      </p>

      <p className="text-xs text-gray-500 mt-1">PNG, JPG, SVG supported</p>

      {onClick}
    </label>
  );
}
