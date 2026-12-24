"use client";

import { useSyncExternalStore } from "react";

/**
 * One site-wide switch for ambient motion: the looping project films on
 * cards, case heroes and the homepage trailer.
 *
 * The loops play on their own, like GIFs, so a visitor can take in every
 * project at a glance. WCAG 2.2.2 still asks for a way to stop anything
 * that moves for more than five seconds, so instead of a pause button on
 * every clip there is one control (in the footer) that pauses them all,
 * and it is remembered on this device. With "reduce motion" set in the
 * system, loops start paused on their poster frame unless the visitor
 * turns motion back on here.
 */

export type MotionPreference = "on" | "off" | null;

const KEY = "aseer-motion";
const listeners = new Set<() => void>();
let current: MotionPreference = null;
let loaded = false;

function read(): MotionPreference {
  try {
    const value = window.localStorage.getItem(KEY);
    return value === "on" || value === "off" ? value : null;
  } catch {
    return null;
  }
}

function getSnapshot(): MotionPreference {
  if (!loaded) {
    current = read();
    loaded = true;
  }
  return current;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    current = read();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function setMotionPreference(preference: MotionPreference) {
  current = preference;
  loaded = true;
  try {
    if (preference) window.localStorage.setItem(KEY, preference);
    else window.localStorage.removeItem(KEY);
  } catch {
    // Storage can be unavailable (private windows); the choice still
    // holds for this page view.
  }
  listeners.forEach((listener) => listener());
}

export function useMotionPreference(): MotionPreference {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}

const REDUCE = "(prefers-reduced-motion: reduce)";

function subscribeToSystem(listener: () => void) {
  const query = window.matchMedia(REDUCE);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

/** The system setting. The server cannot know it, so the first render
 * assumes motion and the real answer follows at once. Reading it during
 * the first render made React throw the page away and draw it again for
 * everyone with reduced motion. */
function useSystemReducedMotion() {
  return useSyncExternalStore(subscribeToSystem, () => window.matchMedia(REDUCE).matches, () => false);
}

/** Whether ambient loops should play right now. */
export function useAmbientMotion(): boolean {
  const preference = useMotionPreference();
  const reduce = useSystemReducedMotion();
  return preference === "on" || (preference === null && !reduce);
}
