import React, { useState, useRef, useEffect } from "react";
import { BeforeAfterEntry } from "../types";

interface BeforeAfterSliderProps {
  entry: BeforeAfterEntry;
}

export function BeforeAfterSlider({ entry }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="flex flex-col bg-white dark:bg-luxury-charcoal rounded-2xl overflow-hidden shadow-2xl border border-gold/10 transition-all duration-300 hover:shadow-gold/5 hover:border-gold/20">
      {/* Slider Container */}
      <div
        ref={containerRef}
        id={`before-after-slider-${entry.id}`}
        className="relative h-[280px] md:h-[340px] w-full overflow-hidden select-none cursor-ew-resize"
        onMouseDown={() => setIsDragging(true)}
        onTouchStart={() => setIsDragging(true)}
      >
        {/* After Image (Background) */}
        <img
          src={entry.afterUrl}
          alt={`${entry.title} After`}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          referrerPolicy="no-referrer"
        />
        <div className="absolute right-4 bottom-4 bg-black/70 text-gold text-xs px-2.5 py-1 rounded-full font-display font-medium uppercase tracking-widest z-10">
          After
        </div>

        {/* Before Image (Overlay clipped by width) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={entry.beforeUrl}
            alt={`${entry.title} Before`}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none max-w-none"
            style={{ width: containerRef.current?.getBoundingClientRect().width }}
            referrerPolicy="no-referrer"
          />
          <div className="absolute left-4 bottom-4 bg-rose-gold text-white text-xs px-2.5 py-1 rounded-full font-display font-medium uppercase tracking-widest z-10">
            Before
          </div>
        </div>

        {/* Slider Handle Divider Line */}
        <div
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 shadow-lg"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Circular Button */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gold border-2 border-white text-white flex items-center justify-center shadow-xl font-bold text-sm">
            ↔
          </div>
        </div>
      </div>

      {/* Description Metrics */}
      <div className="p-5 flex flex-col justify-between flex-grow">
        <div>
          <span className="text-xs font-display uppercase tracking-wider text-rose-gold font-semibold bg-rose-gold/10 px-2.5 py-1 rounded-full">
            {entry.category}
          </span>
          <h4 className="text-lg font-serif font-semibold text-luxury-charcoal dark:text-white mt-2">
            {entry.title}
          </h4>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
            {entry.description}
          </p>
        </div>

        {entry.testimonial && (
          <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
            <span className="text-xs italic text-gray-400 font-serif">
              "{entry.testimonial}"
            </span>
            <div className="text-xs font-display font-medium text-gold mt-1">
              — {entry.clientName || "Verified Client"}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
