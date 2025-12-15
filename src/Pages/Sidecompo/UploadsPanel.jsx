import useUpload from "../../hooks/useUpload";
import UploadButton from "../UploadsPanel/UploadButton";
import UploadContainer from "../UploadsPanel/UploadContainer";
import UploadDropzone from "../UploadsPanel/UploadDropzone";
import { useDispatch } from "react-redux";
import { addSelectedImage } from "../../store/previewSlice";
import { X } from "lucide-react";

export default function UploadsPanel() {
  const dispatch = useDispatch();

  const {
    isDragging,
    files,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    handleFileSelect,
    removeFile,
  } = useUpload();

  return (
    <UploadContainer>
      <input
        type="file"
        id="fileInput"
        accept=".jpg, .jpeg, .png"
        className="hidden"
        onChange={handleFileSelect}
      />

      <UploadDropzone
        isDragging={isDragging}
        handleDragLeave={handleDragLeave}
        handleDragOver={handleDragOver}
        handleDrop={handleDrop}
        onClick={<UploadButton />}
      />

      {files.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-4">
          {files.map((item, index) => (
            <div
              key={index}
              className="relative w-full h-32 border border-gray-300 rounded-lg overflow-hidden"
            >
              {/* Delete button */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  removeFile(index);
                }}
                className="absolute top-1 right-1 z-10 bg-black/60 text-white p-1 rounded-full hover:bg-black cursor-pointer"
              >
                <X size={14} />
              </button>

              <img
                src={item.preview}
                alt="preview"
                onClick={() =>
                  dispatch(
                    addSelectedImage({ id: Date.now(), src: item.preview })
                  )
                }
                className="w-full h-full object-cover cursor-pointer"
              />
            </div>
          ))}
        </div>
      )}
    </UploadContainer>
  );
}
