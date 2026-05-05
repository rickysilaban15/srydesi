// src/components/DraggableSticker.jsx
import { useState, useRef, useEffect } from "react";

export default function DraggableSticker({ text, initialX = 200, initialY = 200 }) {
  const [pos, setPos] = useState({ x: initialX, y: initialY });
  const [dragging, setDragging] = useState(false);
  const [rotation, setRotation] = useState(-12);
  const offset = useRef({ x: 0, y: 0 });
  const el = useRef(null);

  const onMouseDown = (e) => {
    setDragging(true);
    offset.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
  };

  const onMouseMove = (e) => {
    if (!dragging) return;
    setPos({ x: e.clientX - offset.current.x, y: e.clientY - offset.current.y });
    setRotation((Math.random() - 0.5) * 20);
  };

  const onMouseUp = () => {
    setDragging(false);
    setRotation(-12);
  };

  // Touch support
  const onTouchStart = (e) => {
    const t = e.touches[0];
    setDragging(true);
    offset.current = { x: t.clientX - pos.x, y: t.clientY - pos.y };
  };
  const onTouchMove = (e) => {
    if (!dragging) return;
    const t = e.touches[0];
    setPos({ x: t.clientX - offset.current.x, y: t.clientY - offset.current.y });
  };

  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener("touchmove", onTouchMove);
    window.addEventListener("touchend", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onMouseUp);
    };
  }, [dragging, pos]);

  return (
    <div
      ref={el}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      style={{
        position: "fixed",
        left: pos.x,
        top: pos.y,
        zIndex: 500,
        background: "var(--yellow)",
        color: "var(--black)",
        fontFamily: "var(--font-mono)",
        fontSize: "0.65rem",
        fontWeight: "700",
        letterSpacing: "0.2em",
        padding: "0.8rem 1.4rem",
        borderRadius: "50px",
        transform: `rotate(${rotation}deg) scale(${dragging ? 1.1 : 1})`,
        transition: dragging ? "transform 0.1s" : "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        cursor: dragging ? "grabbing" : "grab",
        userSelect: "none",
        boxShadow: dragging ? "8px 8px 20px rgba(0,0,0,0.5)" : "4px 4px 0 rgba(0,0,0,0.3)",
        border: "2px solid var(--black)",
        animation: "stickerFloat 3s ease-in-out infinite alternate",
      }}
    >
      {text}
      <style>{`
        @keyframes stickerFloat {
          from { transform: rotate(${rotation}deg) translateY(0); }
          to { transform: rotate(${rotation}deg) translateY(-8px); }
        }
      `}</style>
    </div>
  );
}