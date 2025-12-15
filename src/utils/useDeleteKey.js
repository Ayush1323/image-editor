import { useEffect } from "react";

export default function useDeleteKey({ active, onDelete }) {
  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (e) => {
      if (e.key === "Delete" || e.key === "Backspace") {
        onDelete();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active, onDelete]);
}
