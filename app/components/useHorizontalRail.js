"use client";
import { useCallback, useEffect, useRef, useState } from 'react';

const EDGE_EPSILON = 2;

export default function useHorizontalRail({ stepPx = 360, itemCount = 0 } = {}) {
    const railRef = useRef(null);
    const [progress, setProgress] = useState(0);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
    const [canScrollNext, setCanScrollNext] = useState(false);

    const updateScrollState = useCallback(() => {
        const rail = railRef.current;
        if (!rail) {
            setProgress(0);
            setCanScrollPrev(false);
            setCanScrollNext(false);
            return;
        }
        const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
        const left = Math.max(0, rail.scrollLeft);
        setProgress(max > EDGE_EPSILON ? Math.min(1, left / max) : 1);
        setCanScrollPrev(left > EDGE_EPSILON);
        setCanScrollNext(max > EDGE_EPSILON && left < max - EDGE_EPSILON);
    }, []);

    useEffect(() => {
        const rail = railRef.current;
        if (!rail) return undefined;

        const raf = requestAnimationFrame(updateScrollState);
        const observer = typeof ResizeObserver !== 'undefined'
            ? new ResizeObserver(updateScrollState)
            : null;
        if (observer) observer.observe(rail);
        window.addEventListener('resize', updateScrollState);

        return () => {
            cancelAnimationFrame(raf);
            observer?.disconnect();
            window.removeEventListener('resize', updateScrollState);
        };
    }, [updateScrollState, itemCount]);

    const scrollRail = useCallback((dir) => {
        const rail = railRef.current;
        if (!rail) return;
        const max = Math.max(0, rail.scrollWidth - rail.clientWidth);
        const left = Math.max(0, rail.scrollLeft);
        if (dir < 0 && left <= EDGE_EPSILON) return;
        if (dir > 0 && left >= max - EDGE_EPSILON) return;
        const distance = Math.min(rail.clientWidth * 0.8, stepPx);
        const target = Math.max(0, Math.min(max, left + dir * distance));
        rail.scrollTo({ left: target, behavior: 'smooth' });
    }, [stepPx]);

    const resetRail = useCallback(() => {
        const rail = railRef.current;
        if (!rail) return;
        rail.scrollTo({ left: 0 });
        requestAnimationFrame(updateScrollState);
    }, [updateScrollState]);

    return {
        railRef,
        progress,
        canScrollPrev,
        canScrollNext,
        scrollRail,
        onRailScroll: updateScrollState,
        resetRail,
    };
}
