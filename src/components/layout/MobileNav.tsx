"use client";

import { useEffect, useRef, useState, type MouseEvent, type SyntheticEvent } from "react";
import { CloseOutlined, MenuOutlined } from "@ant-design/icons";
import styles from "./MobileNav.module.scss";
import type { MobileNavProps } from "@/types/layout";

import { variables } from "@/styles/variables";
const DESKTOP_QUERY = `(min-width: ${variables.lg + 1}px)`;
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

const MobileNav = ({ children }: MobileNavProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const wasVisible = useRef(false);
  const [open, setOpen] = useState(false);

  const openDrawer = async () => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller || dialog.open) return;
    wasVisible.current = false;
    dialog.showModal();
    setOpen(true);
    if (!CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
      await nextFrame();
      await nextFrame();
    }
    scroller.scrollTo({ left: 0, behavior: "auto" });
  };

  const closeDrawer = () => {
    const scroller = scrollerRef.current;
    if (!wasVisible.current) {
      dialogRef.current?.close();
      return;
    }
    scroller?.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const threshold = 1 / window.innerWidth;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio >= threshold) wasVisible.current = true;
        else if (wasVisible.current && dialog.open) dialog.close();
      },
      { root: dialog, threshold: [threshold, 1] }
    );
    observer.observe(sheet);

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = () => {
      if (desktop.matches && dialog.open) dialog.close();
    };
    desktop.addEventListener("change", closeOnDesktop);

    const syncBackdrop = () => {
      dialog.style.setProperty("--drawer-backdrop", String(1 - scroller.scrollLeft / sheet.offsetWidth));
    };
    const needsFallback = !CSS.supports("animation-timeline: scroll()");
    if (needsFallback) scroller.addEventListener("scroll", syncBackdrop);

    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", closeOnDesktop);
      scroller.removeEventListener("scroll", syncBackdrop);
    };
  }, []);

  const handleClick = (event: MouseEvent) => {
    const target = event.target as Element;
    if (!sheetRef.current?.contains(target) || target.closest("a")) closeDrawer();
  };

  const handleCancel = (event: SyntheticEvent) => {
    if (!event.cancelable) return;
    event.preventDefault();
    closeDrawer();
  };

  return (
    <>
      <button
        type="button"
        className={styles.burger}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label="Otwórz menu"
        onClick={openDrawer}
      >
        <MenuOutlined aria-hidden />
      </button>

      <dialog
        ref={dialogRef}
        id="mobile-nav"
        className={styles.drawer}
        aria-label="Menu"
        onClick={handleClick}
        onSubmit={closeDrawer}
        onCancel={handleCancel}
        onClose={() => setOpen(false)}
      >
        <div ref={scrollerRef} className={styles.scroller}>
          <div ref={sheetRef} className={styles.sheet}>
            <button type="button" className={styles.close} aria-label="Zamknij menu" onClick={closeDrawer} autoFocus>
              <CloseOutlined aria-hidden />
            </button>
            {children}
          </div>
        </div>
      </dialog>
    </>
  );
};

export default MobileNav;
