import { useState, useRef } from "react";
import { LayoutGrid, Upload, X } from "lucide-react";
import DesignPanel from "./DesignPanel";
import UploadsPanel from "./UploadsPanel";
import useOutsideClick from "../../utils/outsideClick";

export default function SidebarOptions() {
  const [active, setActive] = useState(null);
  const wrapperRef = useRef(null);

  useOutsideClick(wrapperRef, () => setActive(null));

  const options = [
    {
      id: "design",
      label: "Design",
      icon: <LayoutGrid size={24} />,
      headerLabel: "Templet Designs",
    },
    {
      id: "uploads",
      label: "Uploads",
      icon: <Upload size={24} />,
      headerLabel: "Uploads Templates",
    },
  ];

  const panelComponents = {
    design: <DesignPanel />,
    uploads: <UploadsPanel />,
  };

  const currentLabel = options.find((o) => o.id === active)?.headerLabel || "";

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex flex-col items-center py-10 gap-6">
        {options.map((opt) => (
          <div
            key={opt.id}
            onClick={() => setActive(active === opt.id ? null : opt.id)}
            className={`flex flex-col items-center cursor-pointer select-none
              ${active === opt.id ? "text-black" : "text-white"}
            `}
          >
            {opt.icon}
            <span className="text-xs mt-1">{opt.label}</span>
          </div>
        ))}
      </div>

      <div
        className={`
          absolute top-13 left-14
          bg-gray-200 shadow-lg rounded-2xl
          h-[calc(100vh-92px)]
          transition-all duration-300 ease-in-out
          ${active ? "w-80 opacity-100" : "w-0 opacity-0"}
          overflow-hidden z-50
        `}
      >
        {active && (
          <div className="p-4 h-full flex flex-col">
            <div className="flex justify-between items-center pb-3 border-b border-black/10">
              <h2 className="font-semibold text-lg">{currentLabel}</h2>
              <button
                onClick={() => setActive(null)}
                className="p-1 cursor-pointer rounded hover:bg-gray-200"
              >
                <X size={20} />
              </button>
            </div>

            {/* BODY CONTENT */}
            <div className="mt-4 flex-1 overflow-auto">
              {panelComponents[active]}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
