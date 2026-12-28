import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * CircleGallery — 8-card rotating oval card-stack gallery with pointer drag,
 * inertia, hover violet glow, and click-to-center zoom ("Tap to close").
 */
export default function CircleGallery({ items = [], className = '' }) {
  const containerRef = useRef(null);
  const angleRef = useRef(0);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const dragDistRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const [renderAngle, setRenderAngle] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);

  const count = items.length || 1;

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      if (!isDraggingRef.current && !isHoveredRef.current && selectedIdx === null) {
        if (Math.abs(velocityRef.current) > 0.02) {
          angleRef.current += velocityRef.current;
          velocityRef.current *= 0.94;
        } else {
          velocityRef.current = 0;
          angleRef.current += 0.22; // smooth continuous rotation
        }
        setRenderAngle(angleRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [selectedIdx]);

  const handlePointerDown = (e) => {
    if (selectedIdx !== null) return;
    isDraggingRef.current = true;
    dragDistRef.current = 0;
    containerRef.current?.setPointerCapture?.(e.pointerId);
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const now = performance.now();
    const dx = e.clientX - lastXRef.current;
    dragDistRef.current += Math.abs(dx);
    const dt = Math.max(now - lastTimeRef.current, 8);
    const deltaDeg = dx * 0.45;

    angleRef.current += deltaDeg;
    velocityRef.current = (deltaDeg / dt) * 16.67;

    lastXRef.current = e.clientX;
    lastTimeRef.current = now;
    setRenderAngle(angleRef.current);
  };

  const handlePointerUp = (e) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (e && containerRef.current?.hasPointerCapture?.(e.pointerId)) {
      containerRef.current.releasePointerCapture(e.pointerId);
    }
  };

  const selectedItem = selectedIdx !== null ? items[selectedIdx] : null;

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onClick={() => {
        if (selectedIdx !== null) setSelectedIdx(null);
      }}
      className={`relative mx-auto flex h-[450px] w-full max-w-[500px] items-center justify-center select-none touch-none sm:h-[510px] ${
        selectedIdx !== null ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
      } ${className}`}
      aria-label="Draggable rotating 8-card team gallery"
    >
      {/* Background Rotating 8-Card Stack */}
      <div
        className={`relative flex h-full w-full items-center justify-center transition-all duration-300 ${
          selectedIdx !== null ? 'scale-95 blur-[6px] opacity-55' : ''
        }`}
      >
        {items.map((item, idx) => {
          const theta = ((idx * (360 / count) + renderAngle) * Math.PI) / 180;
          const rx = 110;
          const ry = 116;
          const x = rx * Math.sin(theta);
          const y = ry * Math.cos(theta);
          const depth = (1 + Math.cos(theta)) / 2;
          const scale = 0.82 + 0.18 * depth;
          const zIndex = Math.round(10 + 50 * depth);
          const numLabel = String(idx + 1).padStart(3, '0');

          return (
            <div
              key={`${item.name}-${idx}`}
              onClick={(e) => {
                e.stopPropagation();
                if (dragDistRef.current < 6) {
                  setSelectedIdx(idx);
                }
              }}
              style={{
                transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                zIndex,
              }}
              className="group absolute h-[235px] w-[172px] cursor-pointer sm:h-[268px] sm:w-[198px]"
            >
              <div
                className="w-full h-full relative overflow-hidden bg-[#10141E] transition-all duration-500 border border-white/25 shadow-[0_18px_45px_rgba(0,0,0,0.3)] hover:shadow-[0_25px_60px_rgba(124,58,237,0.45)] hover:border-[#7C3AED] hover:scale-[1.02]"
                style={{ borderRadius: '24px' }}
              >
                <div className="absolute top-3 left-3.5 z-20 pointer-events-none">
                  <span className="text-white font-bold text-xs sm:text-sm font-mono tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]">
                    {numLabel}
                  </span>
                </div>
                {item.img ? (
                  <img
                    alt={`${item.name} — ${item.role}`}
                    draggable={false}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 pointer-events-none select-none"
                    loading="lazy"
                    src={item.img}
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#312E81]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 p-3 pointer-events-none">
                  <span className="inline-block max-w-full truncate px-2 py-0.5 rounded-full text-[9px] font-mono uppercase font-semibold bg-[#7C3AED]/95 text-white shadow-xs mb-1 backdrop-blur-xs">
                    {item.role}
                  </span>
                  <h4 className="text-white text-xs font-medium leading-tight drop-shadow-md">
                    {item.name}
                  </h4>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Centered Expanded Card Overlay ("Tap to close") */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            key={`modal-${selectedIdx}`}
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIdx(null);
            }}
            className="absolute z-50 h-[335px] w-[250px] cursor-pointer overflow-hidden bg-[#10141E] border-2 border-white/85 shadow-[0_28px_70px_-10px_rgba(10,19,34,0.65)] ring-4 ring-[#7C3AED]/25 sm:h-[385px] sm:w-[285px]"
            style={{ borderRadius: '24px' }}
          >
            {selectedItem.img ? (
              <img
                src={selectedItem.img}
                alt={`${selectedItem.name} — ${selectedItem.role}`}
                draggable={false}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#312E81]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-3.5">
              <span className="text-white font-bold text-sm font-mono tracking-wider drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                {String(selectedIdx + 1).padStart(3, '0')}
              </span>
              <span className="rounded-full bg-black/65 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                Tap to close
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4 pointer-events-none">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase font-semibold bg-[#7C3AED]/95 text-white shadow-xs mb-1.5 backdrop-blur-xs">
                {selectedItem.role}
              </span>
              <h4 className="text-white text-base font-semibold leading-tight drop-shadow-md">
                {selectedItem.name}
              </h4>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
