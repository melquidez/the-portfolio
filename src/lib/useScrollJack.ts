"use client";

import { useState, useEffect, useCallback, useRef } from "react";

type ScrollState = "IDLE" | "ANIMATING" | "LOCKED" | "TRANSITIONING";

interface ScrollJackOptions {
    onAnimateForward: (progress: number) => void;
    onAnimateBackward: (progress: number) => void;
    onForwardComplete: () => void;
    onBackwardComplete: () => void;
    animationDuration?: number; // ms
}

export function useScrollJack({
    onAnimateForward,
    onAnimateBackward,
    onForwardComplete,
    onBackwardComplete,
    animationDuration = 800,
}: ScrollJackOptions) {
    const [state, setState] = useState<ScrollState>("IDLE");
    const stateRef = useRef<ScrollState>("IDLE");
    const currentSectionRef = useRef(0);
    const animationRef = useRef<number>(0);
    const lastWheelTime = useRef(0);

    const updateState = useCallback((newState: ScrollState) => {
        stateRef.current = newState;
        setState(newState);
    }, []);

    // Animate from 0 to 1 over animationDuration ms
    const animateForward = useCallback(() => {
        updateState("ANIMATING");
        const start = performance.now();

        function step(now: number) {
            const elapsed = now - start;
            const t = Math.min(elapsed / animationDuration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - t, 3);
            onAnimateForward(eased);

            if (t < 1) {
                animationRef.current = requestAnimationFrame(step);
            } else {
                onAnimateForward(1);
                updateState("LOCKED");
                onForwardComplete();
                // After a brief lock, go back to idle
                setTimeout(() => {
                    updateState("IDLE");
                }, 100);
            }
        }

        animationRef.current = requestAnimationFrame(step);
    }, [animationDuration, onAnimateForward, onForwardComplete, updateState]);

    // Animate from 0 to 1 backward
    const animateBackward = useCallback(() => {
        updateState("ANIMATING");
        const start = performance.now();

        function step(now: number) {
            const elapsed = now - start;
            const t = Math.min(elapsed / animationDuration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            onAnimateBackward(eased);

            if (t < 1) {
                animationRef.current = requestAnimationFrame(step);
            } else {
                onAnimateBackward(1);
                updateState("LOCKED");
                onBackwardComplete();
                setTimeout(() => {
                    updateState("IDLE");
                }, 100);
            }
        }

        animationRef.current = requestAnimationFrame(step);
    }, [animationDuration, onAnimateBackward, onBackwardComplete, updateState]);

    // Wheel handler
    const handleWheel = useCallback(
        (e: WheelEvent) => {
            const now = Date.now();
            if (now - lastWheelTime.current < 300) return; // throttle

            const state = stateRef.current;
            if (state === "ANIMATING" || state === "LOCKED" || state === "TRANSITIONING") {
                e.preventDefault();
                return;
            }

            // Determine direction
            const delta = e.deltaY;
            if (Math.abs(delta) < 10) return; // ignore tiny scrolls

            if (delta > 0) {
                // Scroll down
                e.preventDefault();
                lastWheelTime.current = now;
                animateForward();
            } else if (delta < 0) {
                // Scroll up
                e.preventDefault();
                lastWheelTime.current = now;
                animateBackward();
            }
        },
        [animateForward, animateBackward]
    );

    // Touch handler
    const touchStartY = useRef(0);
    const touchHandled = useRef(false);

    const handleTouchStart = useCallback((e: TouchEvent) => {
        const state = stateRef.current;
        if (state !== "IDLE") return;
        touchStartY.current = e.touches[0].clientY;
        touchHandled.current = false;
    }, []);

    const handleTouchMove = useCallback(
        (e: TouchEvent) => {
            const state = stateRef.current;
            if (state !== "IDLE" || touchHandled.current) return;

            const deltaY = touchStartY.current - e.touches[0].clientY;
            if (Math.abs(deltaY) < 30) return; // threshold

            touchHandled.current = true;
            e.preventDefault();

            if (deltaY > 0) {
                // Swipe up = scroll down
                animateForward();
            } else {
                // Swipe down = scroll up
                animateBackward();
            }
        },
        [animateForward, animateBackward]
    );

    useEffect(() => {
        window.addEventListener("wheel", handleWheel, { passive: false });
        window.addEventListener("touchstart", handleTouchStart, { passive: true });
        window.addEventListener("touchmove", handleTouchMove, { passive: false });

        return () => {
            window.removeEventListener("wheel", handleWheel);
            window.removeEventListener("touchstart", handleTouchStart);
            window.removeEventListener("touchmove", handleTouchMove);
            cancelAnimationFrame(animationRef.current);
        };
    }, [handleWheel, handleTouchStart, handleTouchMove]);

    return { state, currentSection: currentSectionRef.current };
}
