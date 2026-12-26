import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

import { useMediaQuery } from "./useMediaQuery";

export function useMobileMenu() {
  const [openedLocation, setOpenedLocation] = useState<string | null>(null);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navigationRef = useRef<HTMLElement>(null);

  const { key } = useLocation();

  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const isOpen = !isDesktop && openedLocation === key;

  function openMenu() {
    setOpenedLocation(key);
  }

  function closeMenu() {
    setOpenedLocation(null);
  }

  function toggleMenu() {
    setOpenedLocation((current) => (current === key ? null : key));
  }

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenedLocation(null);
        menuButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !navigationRef.current?.contains(event.target)
      ) {
        setOpenedLocation(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isDesktop) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      setOpenedLocation(null);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [isDesktop]);

  return {
    isOpen,
    isDesktop,
    menuButtonRef,
    navigationRef,
    openMenu,
    closeMenu,
    toggleMenu,
  };
}
