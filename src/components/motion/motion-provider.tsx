"use client";

import { createContext, useContext, type ReactNode } from "react";

type MotionSettings = {
  /** site.json features.lite: disables reveal fades, page fades, slideshow and smooth scroll. */
  lite: boolean;
};

const MotionSettingsContext = createContext<MotionSettings>({ lite: false });

export function useMotionSettings(): MotionSettings {
  return useContext(MotionSettingsContext);
}

/**
 * Wraps the app once (root layout) and shares `features.lite` with client effects.
 *
 * Animation itself uses Motion's 2.5 KB WAAPI `animate()` from "motion/mini"
 * (see reveal-controller.tsx, page-fade.tsx) instead of the React `motion.*`
 * components, which keeps the soft fades off the critical JS path.
 */
export function MotionProvider({ lite, children }: MotionSettings & { children: ReactNode }) {
  return <MotionSettingsContext.Provider value={{ lite }}>{children}</MotionSettingsContext.Provider>;
}

/** True when animation should run: not lite and no prefers-reduced-motion. */
export function motionAllowed(lite: boolean): boolean {
  return !lite && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
