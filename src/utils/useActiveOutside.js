import { useEffect } from "react";

export default function useActiveOutside({
  active,
  setActive,
  targetRef,
  deleteButtonRef,
}) {
  useEffect(() => {
    if (!active) return;

    const handleClickOutside = (event) => {
      const clickedOnTarget =
        targetRef.current && targetRef.current.contains(event.target);
      const clickedOnDelete =
        deleteButtonRef.current &&
        deleteButtonRef.current.contains(event.target);
      const clickedOnMoveable = event.target.closest(".moveable-control-box");

      if (!clickedOnTarget && !clickedOnDelete && !clickedOnMoveable) {
        setActive(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, [active, setActive, targetRef, deleteButtonRef]);
}
