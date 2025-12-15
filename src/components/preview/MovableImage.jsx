import Moveable from "react-moveable";
import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { removeSelectedImage } from "../../store/previewSlice";
import useActiveOutside from "../../utils/useActiveOutside";
import useDeleteKey from "../../utils/useDeleteKey";

export default function MovableImage({ id, src, containerRef }) {
  const targetRef = useRef(null);
  const deleteButtonRef = useRef(null);
  const moveableRef = useRef(null);

  const [active, setActive] = useState(false);
  const dispatch = useDispatch();

  useActiveOutside({
    active,
    setActive,
    targetRef,
    deleteButtonRef,
  });

  const frame = useRef({
    translate: [0, 0],
    rotate: 0,
    scale: [1, 1],
  });

  const applyTransform = () => {
    if (!targetRef.current) return;
    targetRef.current.style.transform = `
      translate(${frame.current.translate[0]}px, ${frame.current.translate[1]}px)
      rotate(${frame.current.rotate}deg)
      scale(${frame.current.scale[0]}, ${frame.current.scale[1]})
    `;
  };

  useDeleteKey({
    active,
    onDelete: () => dispatch(removeSelectedImage(id)),
  });

  return (
    <>
      <img
        ref={targetRef}
        src={src}
        alt="preview"
        className={`absolute max-w-full max-h-full ${
          active ? "cursor-move" : "cursor-pointer"
        }`}
        onClick={() => setActive(true)}
      />

      {active && (
        <button
          ref={deleteButtonRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            dispatch(removeSelectedImage(id));
          }}
          className="absolute z-50 bg-red-500 text-white text-xs px-2 py-1 rounded-full shadow-lg top-0 right-0 hover:bg-red-600 cursor-pointer"
        >
          ✕
        </button>
      )}

      {active && (
        <Moveable
          ref={moveableRef}
          target={targetRef}
          draggable
          resizable
          bounds={containerRef}
          onDrag={({ beforeTranslate }) => {
            frame.current.translate = beforeTranslate;
            applyTransform();
          }}
          onResize={({ width, height, drag }) => {
            const container = containerRef.current;
            if (!targetRef.current || !container) return;

            const maxWidth = container.clientWidth - 100;
            const maxHeight = container.clientHeight - 100;

            const newWidth = Math.min(Math.max(100, width), maxWidth);
            const newHeight = Math.min(Math.max(100, height), maxHeight);

            targetRef.current.style.width = `${newWidth}px`;
            targetRef.current.style.height = `${newHeight}px`;

            if (drag?.beforeTranslate) {
              frame.current.translate = drag.beforeTranslate;
              applyTransform();
            }
          }}
        />
      )}
    </>
  );
}
