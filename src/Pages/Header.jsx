import { useRef, useState } from "react";
import { Sun } from "lucide-react";
import useOutsideClick from "../utils/outsideClick";
import { useTheme } from "../context/ThemeContext";

const themes = [
  {
    name: "light",
    label: "Light Theme",
    classes:
      "bg-linear-to-t from-sky-500 to-indigo-500 hover:bg-gradient-to-br text-white",
  },
  {
    name: "dark",
    label: "Dark Theme",
    classes: "bg-gray-800 hover:bg-gray-700 text-white",
  },
  {
    name: "premium",
    label: "Premium Theme",
    classes:
      " bg-linear-to-bl from-violet-500 to-fuchsia-500 hover:bg-gradient-to-br text-white",
  },
  {
    name: "dim",
    label: "Dim Theme",
    classes: "bg-gray-500 hover:bg-gray-600 text-white",
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { changeTheme } = useTheme();

  useOutsideClick(ref, () => setOpen(false));

  return (
    <div
      className={`p-3 flex items-center justify-between relative transition-colors duration-300 bg-primary`}
    >
      <img
        src="https://www.mindinventory.com/images/logo/mindinventory-logo-for-dark-bg.svg"
        alt="logo"
        height={100}
        width={100}
      />

      <div ref={ref} className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="mr-10 cursor-pointer transition-transform hover:scale-110 active:scale-95"
        >
          <Sun size={26} className="text-yellow-400" />
        </button>

        <div
          className={`absolute top-10 right-2 w-80 p-6 bg-white rounded-xl shadow-xl transition-all duration-200 z-50 ${
            open
              ? "opacity-100 scale-100"
              : "opacity-0 scale-95 pointer-events-none"
          }`}
        >
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Select Theme
          </h2>
          <div className="flex flex-col gap-3">
            {themes.map((t) => (
              <button
                key={t.name}
                onClick={() => {
                  changeTheme(t.name);
                  setOpen(false);
                }}
                className={`p-2 rounded-lg shadow-md transition cursor-pointer ${t.classes}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
