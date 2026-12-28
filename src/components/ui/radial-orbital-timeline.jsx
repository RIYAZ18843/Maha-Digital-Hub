import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Link as LinkIcon, Zap, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function RadialOrbitalTimeline({
  timelineData = [],
  centerContent = null,
}) {
  const [expandedItems, setExpandedItems] = useState({});
  const [rotationAngle, setRotationAngle] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pulseEffect, setPulseEffect] = useState({});
  const [activeNodeId, setActiveNodeId] = useState(null);
  const [radius, setRadius] = useState(176);

  const containerRef = useRef(null);
  const orbitRef = useRef(null);
  const nodeRefs = useRef({});
  const lastFrameRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;

    const updateRadius = () => {
      const w = el.clientWidth || 460;
      setRadius(Math.round(Math.min(Math.max(w * 0.365, 122), 182)));
    };

    updateRadius();
    const ro = new ResizeObserver(updateRadius);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!autoRotate) {
      lastFrameRef.current = null;
      return;
    }

    let rafId;
    const tick = (now) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const dt = Math.min(now - lastFrameRef.current, 64);
      lastFrameRef.current = now;

      setRotationAngle((prev) => (prev + dt * 0.008) % 360);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoRotate]);

  const getRelatedItems = (itemId) => {
    const currentItem = timelineData.find((item) => item.id === itemId);
    return currentItem ? currentItem.relatedIds || [] : [];
  };

  const centerViewOnNode = (nodeId) => {
    const nodeIndex = timelineData.findIndex((item) => item.id === nodeId);
    if (nodeIndex === -1 || timelineData.length === 0) return;

    const targetAngle = (nodeIndex / timelineData.length) * 360;
    setIsTransitioning(true);
    setRotationAngle(270 - targetAngle);

    window.setTimeout(() => {
      setIsTransitioning(false);
    }, 520);
  };

  const toggleItem = (id) => {
    setExpandedItems((prev) => {
      const nextState = {};
      const willExpand = !prev[id];
      nextState[id] = willExpand;

      if (willExpand) {
        setActiveNodeId(id);
        setAutoRotate(false);

        const relatedItems = getRelatedItems(id);
        const nextPulse = {};
        relatedItems.forEach((relId) => {
          nextPulse[relId] = true;
        });
        setPulseEffect(nextPulse);
        centerViewOnNode(id);
      } else {
        setActiveNodeId(null);
        setAutoRotate(true);
        setPulseEffect({});
      }

      return nextState;
    });
  };

  const handleContainerClick = (e) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedItems({});
      setActiveNodeId(null);
      setPulseEffect({});
      setAutoRotate(true);
    }
  };

  const calculateNodePosition = (index, total) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radian = (angle * Math.PI) / 180;
    const x = radius * Math.cos(radian);
    const y = radius * Math.sin(radian);
    const zIndex = Math.round(100 + 30 * Math.sin(radian));
    const opacity = Math.max(
      0.78,
      Math.min(1, 0.78 + 0.22 * ((1 + Math.sin(radian)) / 2))
    );

    return { x, y, zIndex, opacity };
  };

  const isRelatedToActive = (itemId) => {
    if (!activeNodeId) return false;
    return getRelatedItems(activeNodeId).includes(itemId);
  };

  const getStatusBadgeClasses = (status) => {
    switch (status) {
      case 'completed':
        return 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-50';
      case 'in-progress':
        return 'border-indigo-200 bg-indigo-50 text-[#4F46E5] hover:bg-indigo-50';
      case 'pending':
      default:
        return 'border-slate-200 bg-slate-100 text-slate-600 hover:bg-slate-100';
    }
  };

  const ringSize = radius * 2;
  const innerRingSize = Math.round(radius * 1.18);

  return (
    <div
      ref={containerRef}
      onClick={handleContainerClick}
      className="relative flex aspect-square w-full select-none items-center justify-center"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.14)_0%,rgba(30,94,255,0.05)_50%,transparent_72%)] blur-xl"
      />

      <div
        ref={orbitRef}
        className="relative flex h-full w-full items-center justify-center"
        style={{ perspective: '1000px' }}
      >
        {/* Central Pulsing Hub */}
        <div
          onClick={(e) => {
            e.stopPropagation();
            setExpandedItems({});
            setActiveNodeId(null);
            setPulseEffect({});
            setAutoRotate(true);
          }}
          className="relative z-20 flex h-40 w-40 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-full border-2 border-[#4F46E5]/30 bg-white shadow-[0_18px_48px_rgba(79,70,229,0.24)] ring-[8px] ring-[#4F46E5]/[0.08] transition-transform duration-200 hover:scale-105 sm:h-48 sm:w-48"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-full border border-[#4F46E5]/20 animate-ping opacity-40"
          />
          {centerContent || (
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#4F46E5] to-sky-500" />
          )}
        </div>

        {/* Solid Round Concentric Rings */}
        <div
          aria-hidden="true"
          style={{ width: `${ringSize}px`, height: `${ringSize}px` }}
          className="pointer-events-none absolute rounded-full border border-indigo-300/60"
        />
        <div
          aria-hidden="true"
          style={{ width: `${innerRingSize}px`, height: `${innerRingSize}px` }}
          className="pointer-events-none absolute rounded-full border border-indigo-200/50"
        />

        {/* Orbiting Timeline Nodes */}
        {timelineData.map((item, index) => {
          const pos = calculateNodePosition(index, timelineData.length);
          const isExpanded = Boolean(expandedItems[item.id]);
          const isRelated = isRelatedToActive(item.id);
          const isPulsing = Boolean(pulseEffect[item.id]);
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              ref={(el) => {
                nodeRefs.current[item.id] = el;
              }}
              style={{
                transform: `translate(${pos.x}px, ${pos.y}px)`,
                zIndex: isExpanded ? 200 : pos.zIndex,
                opacity: isExpanded ? 1 : pos.opacity,
              }}
              className={`absolute flex flex-col items-center ${
                isTransitioning ? 'transition-all duration-500 ease-out' : ''
              }`}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleItem(item.id);
                }}
                className="group relative flex flex-col items-center focus:outline-none"
              >
                {/* Energy Glow Halo */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-1.5 rounded-full transition-opacity duration-300 ${
                    isPulsing
                      ? 'animate-pulse bg-indigo-400/25 opacity-100'
                      : 'opacity-0 group-hover:opacity-100 bg-indigo-400/15'
                  }`}
                />

                {/* Circular Node Icon */}
                <div
                  className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 bg-white transition-all duration-200 sm:h-11 sm:w-11 ${
                    isExpanded
                      ? 'scale-125 border-[#4F46E5] shadow-[0_12px_26px_rgba(79,70,229,0.28)]'
                      : isRelated
                      ? 'scale-110 border-[#4F46E5]/80 ring-4 ring-indigo-500/15'
                      : 'border-indigo-200/80 shadow-[0_6px_18px_rgba(15,23,42,0.08)] group-hover:scale-105 group-hover:border-[#4F46E5]/60'
                  }`}
                >
                  <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
                </div>

                {/* Upright Node Label */}
                <span
                  className={`mt-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-tight shadow-2xs transition-all duration-200 ${
                    isExpanded
                      ? 'border-[#4F46E5] bg-[#4F46E5] text-white'
                      : isRelated
                      ? 'border-indigo-300 bg-indigo-50 text-[#4338CA]'
                      : 'border-slate-200/90 bg-white/95 text-[#0A1322] group-hover:border-indigo-200'
                  }`}
                >
                  {item.title}
                </span>
              </button>

              {/* Expanded Node Detail Card */}
              {isExpanded && (
                <Card
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-16 left-1/2 z-50 w-[268px] -translate-x-1/2 overflow-visible border-indigo-200/90 bg-white/95 shadow-[0_20px_50px_rgba(15,23,42,0.16)] backdrop-blur-md"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 h-3 w-px -translate-x-1/2 bg-[#4F46E5]/50"
                  />

                  <CardHeader className="p-4 pb-2">
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant="outline"
                        className={`px-2 py-0.5 text-[10px] font-semibold uppercase ${getStatusBadgeClasses(
                          item.status
                        )}`}
                      >
                        {item.status === 'completed'
                          ? 'Phase Ready'
                          : item.status === 'in-progress'
                          ? 'In Build'
                          : 'Launch Step'}
                      </Badge>

                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10.5px] font-medium text-slate-400">
                          {item.date}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleItem(item.id);
                          }}
                          aria-label="Close detail card"
                          className="rounded-md p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <CardTitle className="mt-1.5 text-[15px] font-bold text-[#0A1322]">
                      {item.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="p-4 pt-1 text-[12px] leading-relaxed text-slate-600">
                    <p>{item.content}</p>

                    {/* Readiness / Coverage Meter */}
                    <div className="mt-3 border-t border-slate-100 pt-2.5">
                      <div className="mb-1 flex items-center justify-between text-[11px]">
                        <span className="flex items-center font-medium text-slate-500">
                          <Zap className="mr-1 h-3 w-3 text-[#4F46E5]" />
                          Stack Impact
                        </span>
                        <span className="font-mono font-semibold text-[#0A1322]">
                          {item.energy}%
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#1E5EFF] to-[#4F46E5]"
                          style={{ width: `${item.energy}%` }}
                        />
                      </div>
                    </div>

                    {/* Connected Nodes */}
                    {item.relatedIds && item.relatedIds.length > 0 && (
                      <div className="mt-3 border-t border-slate-100 pt-2.5">
                        <div className="mb-1.5 flex items-center text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                          <LinkIcon className="mr-1 h-2.5 w-2.5" />
                          <span>Connected Nodes</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {item.relatedIds.map((relatedId) => {
                            const relatedItem = timelineData.find(
                              (i) => i.id === relatedId
                            );
                            if (!relatedItem) return null;

                            return (
                              <Button
                                key={relatedId}
                                type="button"
                                variant="outline"
                                size="sm"
                                className="h-6 rounded-md border-slate-200 bg-slate-50 px-2 py-0 text-[10.5px] font-medium text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-[#4F46E5]"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleItem(relatedId);
                                }}
                              >
                                <span>{relatedItem.title}</span>
                                <ArrowRight className="ml-1 h-2.5 w-2.5 opacity-70" />
                              </Button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
