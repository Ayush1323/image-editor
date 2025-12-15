import { useState, useEffect } from "react";

export default function useUpload() {
  const [isDragging, setIsDragging] = useState(false);

  // Load images from localStorage safely in React 19
  const [files, setFiles] = useState(() => {
    const saved = localStorage.getItem("uploadedImages");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("uploadedImages", JSON.stringify(files));
  }, [files]);

  const convertToBase64 = (file) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.readAsDataURL(file);
    });

  const handleFileSelect = async (e) => {
    const incoming = Array.from(e.target.files);
    addFiles(incoming);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const incoming = Array.from(e.dataTransfer.files);
    addFiles(incoming);
  };

  const addFiles = async (incoming) => {
    const mapped = await Promise.all(
      incoming.map(async (file) => ({
        fileName: file.name,
        preview: await convertToBase64(file),
      }))
    );

    setFiles((prev) => [...prev, ...mapped]);
  };

  // ⭐ delete file by index
  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  return {
    isDragging,
    files,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    handleFileSelect,
    removeFile,
  };
}
