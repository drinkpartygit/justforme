import { useCallback, useEffect } from "react";
import type { FunctionComponent, ReactNode, RefObject } from "react";

interface ScrollFadeProps {
  children: ReactNode;
  fadeStart?: boolean;
  fadeEnd?: boolean;
  scrollElementRef?: RefObject<HTMLElement | null>;
  type?: "vertical" | "horizontal";
}

const ScrollFade: FunctionComponent<ScrollFadeProps> = ({
  children,
  fadeStart = true,
  fadeEnd = true,
  scrollElementRef,
  type = "vertical",
}) => {
  const handleVerticalScrollFade = useCallback(
    (scrollElement: HTMLElement) => {
      const { scrollHeight, clientHeight, scrollTop, classList } =
        scrollElement;

      if (scrollHeight > clientHeight) {
        const isScrolledToBottom = scrollHeight <= clientHeight + scrollTop + 1;
        const isScrolledToTop = isScrolledToBottom ? false : scrollTop === 0;

        if (fadeEnd)
          classList.toggle("scroll-fade-bottom", !isScrolledToBottom);
        if (fadeStart) classList.toggle("scroll-fade-top", !isScrolledToTop);
      } else {
        // No scrollable overflow: remove fades
        classList.remove("scroll-fade-top", "scroll-fade-bottom");
      }
    },
    [fadeEnd, fadeStart],
  );

  const handleHorizontalScrollFade = useCallback(
    (scrollElement: HTMLElement) => {
      const { scrollWidth, clientWidth, scrollLeft, classList } = scrollElement;

      if (scrollWidth > clientWidth) {
        const isScrolledToRight = scrollWidth <= clientWidth + scrollLeft + 1;
        const isScrolledToLeft = isScrolledToRight ? false : scrollLeft === 0;

        if (fadeEnd) classList.toggle("scroll-fade-right", !isScrolledToRight);
        if (fadeStart) classList.toggle("scroll-fade-left", !isScrolledToLeft);
      } else {
        // No scrollable overflow: remove fades
        classList.remove("scroll-fade-left", "scroll-fade-right");
      }
    },
    [fadeEnd, fadeStart],
  );

  const handleScrollFade = useCallback(() => {
    const scrollElement = scrollElementRef?.current;
    const isVertical = type === "vertical";

    if (scrollElement) {
      if (isVertical) handleVerticalScrollFade(scrollElement);
      else handleHorizontalScrollFade(scrollElement);
    }
  }, [
    handleHorizontalScrollFade,
    handleVerticalScrollFade,
    scrollElementRef,
    type,
  ]);

  useEffect(() => {
    const scrollElement = scrollElementRef?.current;
    let observer: MutationObserver | undefined;

    if (scrollElement) {
      scrollElement.classList.add("scroll-fade");
      handleScrollFade();

      observer = new MutationObserver(handleScrollFade);
      observer.observe(scrollElement, {
        childList: true,
        subtree: true,
      });

      scrollElement.addEventListener("scroll", handleScrollFade);
    }

    return () => {
      if (scrollElement) {
        scrollElement.removeEventListener("scroll", handleScrollFade);
      }
      if (observer) observer.disconnect();
    };
    // Recompute fades if these change
  }, [fadeEnd, fadeStart, handleScrollFade, scrollElementRef, type]);

  return children;
};

export default ScrollFade;
