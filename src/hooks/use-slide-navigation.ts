"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** 메뉴나 화살표로 섹션을 고른 순간, 화면이 넘어가기 전에 알린다. detail은 섹션 id */
export const SECTION_OPEN_EVENT = "section-open";

interface UseSlideNavigationOptions {
  sectionIds: string[];
}

/** Interactive elements that should NOT trigger section navigation */
const INTERACTIVE_SELECTOR = [
  "a",
  "button",
  "input",
  "textarea",
  "select",
  "[role='button']",
  "[role='dialog']",
  "[role='tooltip']",
  "video",
  ".pdf-controls",
  "[contenteditable]",
  "[data-no-section-nav]",
  "[data-annotation-area]",
  "[data-annotation-card]",
].join(", ");

/** Sections whose content scrolls internally instead of PPT-style navigation */
const SCROLLABLE_SECTIONS = new Set(["about", "experience", "projects", "articles", "skills", "contact"]);
const MOBILE_NAV_QUERY = "(max-width: 768px), (pointer: coarse)";

export function useSlideNavigation({ sectionIds }: UseSlideNavigationOptions) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentIndexRef = useRef(0);
  const isScrolling = useRef(false);
  const cooldownRef = useRef(false);

  // Keep ref in sync for use in event handlers (avoids stale closures)
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  /* ── Sync currentIndex with scroll position ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrolling.current) return;
        let best: { id: string; ratio: number } | null = null;
        for (const entry of entries) {
          if (
            entry.intersectionRatio > 0 &&
            (!best || entry.intersectionRatio > best.ratio)
          ) {
            best = { id: entry.target.id, ratio: entry.intersectionRatio };
          }
        }
        if (best) {
          const idx = sectionIds.indexOf(best.id);
          if (idx >= 0) {
            setCurrentIndex(idx);
            const hash = `#${best.id}`;
            if (window.location.hash !== hash) {
              window.history.replaceState(null, "", `/portfolio${hash}`);
            }
          }
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75] }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sectionIds]);

  /* ── 창 크기나 휴대폰 방향이 바뀌면 섹션 높이도 바뀌므로 보던 섹션에 다시 맞춘다 ── */
  useEffect(() => {
    const keepSection = () => {
      const el = document.getElementById(sectionIds[currentIndexRef.current]);
      if (el) window.scrollTo({ top: el.offsetTop, behavior: "instant" });
    };
    window.addEventListener("resize", keepSection);
    return () => window.removeEventListener("resize", keepSection);
  }, [sectionIds]);

  /* ── Navigate to section ── */
  const goTo = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(sectionIds.length - 1, index));
      const el = document.getElementById(sectionIds[clamped]);
      if (!el) return;

      isScrolling.current = true;
      cooldownRef.current = true;
      setCurrentIndex(clamped);

      // Sync URL hash with current section
      const hash = `#${sectionIds[clamped]}`;
      if (window.location.hash !== hash) {
        window.history.replaceState(null, "", `/portfolio${hash}`);
      }

      const top = el.offsetTop;
      window.scrollTo({ top, behavior: "smooth" });
      window.dispatchEvent(new CustomEvent(SECTION_OPEN_EVENT, { detail: sectionIds[clamped] }));

      setTimeout(() => {
        isScrolling.current = false;
      }, 800);
      setTimeout(() => {
        cooldownRef.current = false;
      }, 1000);
    },
    [sectionIds]
  );

  const goNext = useCallback(() => {
    if (cooldownRef.current) return;
    goTo(currentIndex + 1);
  }, [currentIndex, goTo]);

  const goPrev = useCallback(() => {
    if (cooldownRef.current) return;
    goTo(currentIndex - 1);
  }, [currentIndex, goTo]);

  /* ── Keyboard handler ── */
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      // 영상과 소리에서는 화살표로 앞뒤를 넘긴다
      if (tag === "VIDEO" || tag === "AUDIO") return;
      // 프로젝트 창이 열려 있으면 화살표는 창 안의 프로젝트를 넘긴다
      if (document.querySelector("[role='dialog']")) return;

      switch (e.key) {
        case "ArrowRight":
          e.preventDefault();
          goNext();
          break;
        case "ArrowLeft":
          e.preventDefault();
          goPrev();
          break;
        case "Home":
          e.preventDefault();
          goTo(0);
          break;
        case "End":
          e.preventDefault();
          goTo(sectionIds.length - 1);
          break;
      }
    },
    [goNext, goPrev, goTo, sectionIds.length]
  );

  /* ── Block native scroll so only click/keyboard navigates ── */
  /* For scrollable sections (e.g. "projects"), forward wheel to internal scroller */
  useEffect(() => {
    const mobileNav = window.matchMedia(MOBILE_NAV_QUERY).matches;

    /** Find the internal scroll container for the current section */
    const getScroller = (): HTMLElement | null => {
      const sectionId = sectionIds[currentIndexRef.current];
      if (!sectionId) return null;
      const section = document.getElementById(sectionId);
      if (mobileNav) {
        return (
          section?.querySelector<HTMLElement>("[data-scroller]") ??
          section?.querySelector<HTMLElement>(":scope > div") ??
          null
        );
      }
      if (!SCROLLABLE_SECTIONS.has(sectionId)) return null;
      return section?.querySelector<HTMLElement>("[data-scroller]") ?? null;
    };

    /** Check if the event target is inside a modal overlay (z-index ≥ 50) */
    // 버튼 속 그림(SVG)을 눌러도 알아보도록 HTMLElement가 아니라 Element로 확인한다
    const isInsideModal = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return target.closest("[role='dialog'], [data-modal-overlay]") !== null;
    };

    const isInsideInteractiveElement = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return target.closest(INTERACTIVE_SELECTOR) !== null;
    };

    const blockWheel = (e: WheelEvent) => {
      // Let modal handle its own scroll natively
      if (isInsideModal(e.target)) return;

      e.preventDefault();
      const scroller = getScroller();
      if (scroller) {
        // Convert line/page units to pixels
        let dy = e.deltaY;
        if (e.deltaMode === 1) dy *= 20; // line → px
        if (e.deltaMode === 2) dy *= window.innerHeight; // page → px
        scroller.scrollBy({ top: dy, behavior: "instant" });
      }
    };

    let touchStartX = 0;
    let touchStartY = 0;
    let lastTouchY = 0;
    let touchMoved = false;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      lastTouchY = touchStartY;
      touchMoved = false;
    };
    const blockTouchMove = (e: TouchEvent) => {
      // Let modal handle its own touch scroll natively
      if (isInsideModal(e.target)) return;
      // Let scrollable tabs and other interactive controls handle horizontal swipe natively
      if (isInsideInteractiveElement(e.target)) return;

      touchMoved = true;
      e.preventDefault();
      const scroller = getScroller();
      if (scroller) {
        const deltaY = lastTouchY - e.touches[0].clientY;
        lastTouchY = e.touches[0].clientY;
        scroller.scrollBy({ top: deltaY, behavior: "instant" });
      }
    };

    const navigateByTapX = (clientX: number) => {
      if (clientX >= window.innerWidth / 2) {
        goTo(currentIndexRef.current + 1);
      } else {
        goTo(currentIndexRef.current - 1);
      }
    };

    const shouldIgnoreMobileTap = (target: EventTarget | null) => {
      if (cooldownRef.current) return true;
      if (isInsideModal(target)) return true;
      if (
        target instanceof Element &&
        // data-tap: 누르면 반응하지만, 그 위에서 시작한 스크롤은 막지 않는 요소
        target.closest(`${INTERACTIVE_SELECTOR}, [data-tap]`)
      ) {
        return true;
      }

      return false;
    };

    const isTapGesture = (clientX: number, clientY: number) => {
      const dx = Math.abs(clientX - touchStartX);
      const dy = Math.abs(clientY - touchStartY);
      return !touchMoved || (dx <= 12 && dy <= 12);
    };

    const handleMobilePointerTap = (e: PointerEvent) => {
      if (!mobileNav || e.pointerType !== "touch") return;
      if (shouldIgnoreMobileTap(e.target)) return;
      if (!isTapGesture(e.clientX, e.clientY)) return;
      navigateByTapX(e.clientX);
    };

    const handleMobileTouchEnd = (e: TouchEvent) => {
      if (!mobileNav) return;
      if (shouldIgnoreMobileTap(e.target)) return;
      const touch = e.changedTouches[0];
      if (!touch || !isTapGesture(touch.clientX, touch.clientY)) return;
      e.preventDefault();
      navigateByTapX(touch.clientX);
    };

    // CSS-level scroll lock
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    window.addEventListener("wheel", blockWheel, { passive: false });
    document.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    document.addEventListener("touchmove", blockTouchMove, { passive: false });
    document.addEventListener("touchend", handleMobileTouchEnd, { passive: false });
    document.addEventListener("pointerup", handleMobilePointerTap);

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      window.removeEventListener("wheel", blockWheel);
      document.removeEventListener("touchstart", handleTouchStart);
      document.removeEventListener("touchmove", blockTouchMove);
      document.removeEventListener("touchend", handleMobileTouchEnd);
      document.removeEventListener("pointerup", handleMobilePointerTap);
    };
  }, [goTo, sectionIds]);

  /* ── Navigate to section from URL hash on initial load ── */
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const idx = sectionIds.indexOf(hash);
      if (idx >= 0) {
        // Delay slightly to ensure DOM sections are rendered
        requestAnimationFrame(() => goTo(idx));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Listen for nav requests from other components (e.g. SceneNavbar) ── */
  useEffect(() => {
    const handleNavRequest = (e: Event) => {
      const sectionId = (e as CustomEvent<string>).detail;
      const idx = sectionIds.indexOf(sectionId);
      if (idx >= 0) goTo(idx);
    };

    window.addEventListener("slide-nav-goto", handleNavRequest);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("slide-nav-goto", handleNavRequest);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyDown, goTo, sectionIds]);

  return {
    currentIndex,
    total: sectionIds.length,
    goTo,
    goNext,
    goPrev,
    isFirst: currentIndex === 0,
    isLast: currentIndex === sectionIds.length - 1,
  };
}
