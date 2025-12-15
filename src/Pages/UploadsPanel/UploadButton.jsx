export default function UploadButton() {
  return (
    <button
      type="button"
      onClick={() => document.getElementById("fileInput").click()}
      className="mt-4 px-4 py-2 text-sm bg-gray-300 rounded-lg 
      hover:bg-gray-400 cursor-pointer"
    >
      Choose File
    </button>
  );
}
