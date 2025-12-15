// components/preview/PreviewImages.jsx
import { useSelector } from "react-redux";
import MovableImage from "../../components/preview/MovableImage";

export default function PreviewImages({ containerRef }) {
  const selectedImages = useSelector((state) => state.preview.selectedImages);

  return (
    <div className="w-full h-full relative flex items-center justify-center">
      {selectedImages && selectedImages.length > 0 ? (
        selectedImages.map((img) => (
          <MovableImage
            key={img.id}
            id={img.id}
            src={img.src}
            containerRef={containerRef}
          />
        ))
      ) : (
        <p className="text-gray-500">Upload Images From Design or Uploads.</p>
      )}
    </div>
  );
}
