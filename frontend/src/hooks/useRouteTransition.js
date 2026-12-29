import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

export function useRouteTransition(elementRef) {
  const location = useLocation();

  useLayoutEffect(() => {
    const element = elementRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    if (typeof element.animate !== "function") {
      element.classList.add("route-enter-fallback");
      const fallbackTimer = window.setTimeout(() => {
        element.classList.remove("route-enter-fallback");
      }, 400);

      return () => {
        window.clearTimeout(fallbackTimer);
        element.classList.remove("route-enter-fallback");
      };
    }

    const animation = element.animate(
      [
        { opacity: 0.82, transform: "translate3d(4px, 6px, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ],
      { duration: 400, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );

    return () => animation.cancel();
  }, [elementRef, location.key]);
}
