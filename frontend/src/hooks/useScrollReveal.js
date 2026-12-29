import { useCallback, useEffect, useRef, useState } from "react";

function shouldRevealImmediately() {
  if (typeof window === "undefined") return true;
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  );
}

export function useScrollReveal() {
  const elementRef = useRef(null);
  const ref = useCallback((element) => {
    elementRef.current = element;
  }, []);
  const [isRevealed, setIsRevealed] = useState(shouldRevealImmediately);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || shouldRevealImmediately()) {
      setIsRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsRevealed(true);
        observer.unobserve(element);
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const className = isRevealed ? "motion-reveal is-revealed" : "motion-reveal";
  return [ref, className];
}
