import { useRef } from "react";
import "./App.css";
import Header from "./Pages/Header";
import PreviewImages from "./Pages/mainPreview/PreviewImages";
import Sidebar from "./Pages/Sidebar";

function App() {
  const containerRef = useRef(null);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Section */}
      <div className="flex flex-col flex-1">
        <Header />

        {/* Page Content */}
        <main className="p-4 bg-gray-100 overflow-auto shadow-2xl">
          <div
            ref={containerRef}
            className="p-4 h-[calc(100vh-92px)] bg-preview-bg shadow-2xl rounded-2xl overflow-hidden"
          >
            <PreviewImages containerRef={containerRef} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
