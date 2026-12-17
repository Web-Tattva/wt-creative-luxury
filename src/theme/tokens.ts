/**
 * Design tokens: the single source of the visual identity for Minimal Luxury.
 *
 * tokensToCss() turns these into CSS custom properties (:root and .dark) that are
 * inlined in <head> by the root layout. Tailwind utilities (bg-primary, rounded-lg,
 * shadow-md, font-heading, py-section, max-w-site...) read those variables via
 * the @theme block in src/app/globals.css.
 *
 * "Minimal Luxury" style:
 * - Warm ivory paper & soft charcoal-brown ink in light mode; espresso & linen in dark mode.
 * - COLOR_PRESETS override the muted accent (`sandstone` | `sage` | `mauve`).
 * - Fonts: switch the single import in src/theme/fonts.ts (`classic` | `contemporary`).
 * - Motion tokens are deliberately slow (900ms base) for the calm, unhurried feel.
 *
 * Colours use OKLCH. Keep foreground/background pairs at WCAG AA contrast (4.5:1).
 */
import type { ColorPresetName } from "./presets";

type ColorScale = {
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  destructive: string;
  "destructive-foreground": string;
  success: string;
  border: string;
  input: string;
  ring: string;
  /** Muted highlight for eyebrows, numerals, and active markers. */
  highlight: string;
  /** Subtle tinted surface for alternating bands. */
  surface: string;
  /** WhatsApp button background + text/icon colour (keep 4.5:1 contrast). */
  whatsapp: string;
  "whatsapp-foreground": string;
};

type AccentKeys =
  | "primary"
  | "primary-foreground"
  | "accent"
  | "accent-foreground"
  | "ring"
  | "highlight"
  | "surface";

export type ColorPreset = {
  light: Pick<ColorScale, AccentKeys>;
  dark: Pick<ColorScale, AccentKeys>;
  og: Tokens["og"];
};

export type Tokens = {
  colors: { light: ColorScale; dark: ColorScale };
  radius: string;
  shadow: { light: Record<"sm" | "md" | "lg", string>; dark: Record<"sm" | "md" | "lg", string> };
  spacing: {
    unit: string;
    section: string;
    sectionSm: string;
    container: string;
    gutter: string;
    header: string;
  };
  /** Social share image colours (hex/rgb only: the OG renderer has no oklch support). */
  og: { from: string; to: string; text: string };
  motion: {
    durationFast: string;
    durationBase: string;
    easing: string;
  };
};

export const tokens: Tokens = {
  colors: {
    light: {
      background: "oklch(0.977 0.006 80)",
      foreground: "oklch(0.24 0.012 60)",
      card: "oklch(0.988 0.004 80)",
      "card-foreground": "oklch(0.24 0.012 60)",
      popover: "oklch(0.988 0.004 80)",
      "popover-foreground": "oklch(0.24 0.012 60)",
      primary: "oklch(0.47 0.055 62)",
      "primary-foreground": "oklch(0.985 0.004 80)",
      secondary: "oklch(0.94 0.008 78)",
      "secondary-foreground": "oklch(0.26 0.012 60)",
      muted: "oklch(0.945 0.007 78)",
      "muted-foreground": "oklch(0.46 0.014 60)",
      accent: "oklch(0.93 0.016 70)",
      "accent-foreground": "oklch(0.3 0.03 60)",
      destructive: "oklch(0.52 0.16 28)",
      "destructive-foreground": "oklch(0.99 0 0)",
      success: "oklch(0.47 0.09 150)",
      border: "oklch(0.885 0.01 75)",
      input: "oklch(0.83 0.012 75)",
      ring: "oklch(0.47 0.055 62)",
      highlight: "oklch(0.47 0.055 62)",
      surface: "oklch(0.955 0.009 78)",
      whatsapp: "oklch(0.46 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
    dark: {
      background: "oklch(0.17 0.008 60)",
      foreground: "oklch(0.93 0.01 80)",
      card: "oklch(0.205 0.009 60)",
      "card-foreground": "oklch(0.93 0.01 80)",
      popover: "oklch(0.205 0.009 60)",
      "popover-foreground": "oklch(0.93 0.01 80)",
      primary: "oklch(0.78 0.05 70)",
      "primary-foreground": "oklch(0.2 0.01 60)",
      secondary: "oklch(0.25 0.01 60)",
      "secondary-foreground": "oklch(0.93 0.01 80)",
      muted: "oklch(0.23 0.009 60)",
      "muted-foreground": "oklch(0.74 0.014 75)",
      accent: "oklch(0.27 0.02 65)",
      "accent-foreground": "oklch(0.93 0.01 80)",
      destructive: "oklch(0.68 0.16 26)",
      "destructive-foreground": "oklch(0.16 0.01 60)",
      success: "oklch(0.72 0.11 150)",
      border: "oklch(1 0 0 / 0.12)",
      input: "oklch(1 0 0 / 0.18)",
      ring: "oklch(0.78 0.05 70)",
      highlight: "oklch(0.8 0.05 70)",
      surface: "oklch(0.195 0.009 60)",
      whatsapp: "oklch(0.46 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
  },
  // Quiet, near-square geometry: luxury reads as restraint.
  radius: "0.125rem",
  shadow: {
    light: {
      sm: "0 1px 2px 0 oklch(0.24 0.012 60 / 0.04)",
      md: "0 12px 32px -12px oklch(0.24 0.012 60 / 0.12)",
      lg: "0 30px 60px -24px oklch(0.24 0.012 60 / 0.2)",
    },
    dark: {
      sm: "0 1px 2px 0 oklch(0 0 0 / 0.35)",
      md: "0 12px 32px -12px oklch(0 0 0 / 0.5)",
      lg: "0 30px 60px -24px oklch(0 0 0 / 0.65)",
    },
  },
  spacing: {
    unit: "0.25rem",
    section: "clamp(5rem, 11vw, 9.5rem)",
    sectionSm: "clamp(3rem, 6vw, 5.5rem)",
    container: "86rem",
    gutter: "clamp(1.25rem, 5vw, 3.5rem)",
    header: "4.75rem",
  },
  og: { from: "#2b2622", to: "#8a7458", text: "#f7f3ec" },
  motion: {
    durationFast: "300ms",
    durationBase: "900ms",
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
};

/**
 * 3 Minimal Luxury colour presets (muted, low-chroma accents):
 * - sandstone: Warm bronze & ivory. Interiors, architects, kitchens, galleries. [default]
 * - sage:      Muted botanical green. Landscape, pools, wedding decor, wellness studios.
 * - mauve:     Dusky rose-mauve. Bridal, makeup, fashion, embroidery, photography.
 */
export const COLOR_PRESETS: Record<ColorPresetName, ColorPreset> = {
  sandstone: {
    light: {
      primary: "oklch(0.47 0.055 62)",
      "primary-foreground": "oklch(0.985 0.004 80)",
      accent: "oklch(0.93 0.016 70)",
      "accent-foreground": "oklch(0.3 0.03 60)",
      ring: "oklch(0.47 0.055 62)",
      highlight: "oklch(0.47 0.055 62)",
      surface: "oklch(0.955 0.009 78)",
    },
    dark: {
      primary: "oklch(0.78 0.05 70)",
      "primary-foreground": "oklch(0.2 0.01 60)",
      accent: "oklch(0.27 0.02 65)",
      "accent-foreground": "oklch(0.93 0.01 80)",
      ring: "oklch(0.78 0.05 70)",
      highlight: "oklch(0.8 0.05 70)",
      surface: "oklch(0.195 0.009 60)",
    },
    og: { from: "#2b2622", to: "#8a7458", text: "#f7f3ec" },
  },
  sage: {
    light: {
      primary: "oklch(0.45 0.045 150)",
      "primary-foreground": "oklch(0.985 0.004 120)",
      accent: "oklch(0.93 0.015 145)",
      "accent-foreground": "oklch(0.3 0.03 150)",
      ring: "oklch(0.45 0.045 150)",
      highlight: "oklch(0.45 0.045 150)",
      surface: "oklch(0.955 0.009 130)",
    },
    dark: {
      primary: "oklch(0.78 0.045 150)",
      "primary-foreground": "oklch(0.2 0.01 150)",
      accent: "oklch(0.27 0.02 150)",
      "accent-foreground": "oklch(0.93 0.01 120)",
      ring: "oklch(0.78 0.045 150)",
      highlight: "oklch(0.8 0.045 150)",
      surface: "oklch(0.195 0.01 150)",
    },
    og: { from: "#232a25", to: "#5f7464", text: "#f3f5f0" },
  },
  mauve: {
    light: {
      primary: "oklch(0.47 0.05 350)",
      "primary-foreground": "oklch(0.985 0.004 350)",
      accent: "oklch(0.93 0.016 350)",
      "accent-foreground": "oklch(0.3 0.03 350)",
      ring: "oklch(0.47 0.05 350)",
      highlight: "oklch(0.47 0.05 350)",
      surface: "oklch(0.957 0.008 350)",
    },
    dark: {
      primary: "oklch(0.8 0.045 350)",
      "primary-foreground": "oklch(0.2 0.01 350)",
      accent: "oklch(0.27 0.02 350)",
      "accent-foreground": "oklch(0.93 0.01 350)",
      ring: "oklch(0.8 0.045 350)",
      highlight: "oklch(0.82 0.045 350)",
      surface: "oklch(0.195 0.01 350)",
    },
    og: { from: "#2a2326", to: "#86687a", text: "#f7f1f3" },
  },
};

export function withPreset(preset: ColorPresetName, t: Tokens = tokens): Tokens {
  const p = COLOR_PRESETS[preset];
  return {
    ...t,
    colors: { light: { ...t.colors.light, ...p.light }, dark: { ...t.colors.dark, ...p.dark } },
    og: p.og,
  };
}

function declarations(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([name, value]) => `--${name}:${value};`)
    .join("");
}

export function tokensToCss(preset: ColorPresetName = "sandstone", base: Tokens = tokens): string {
  const t = withPreset(preset, base);
  const shared = {
    radius: t.radius,
    "wt-spacing": t.spacing.unit,
    "wt-section": t.spacing.section,
    "wt-section-sm": t.spacing.sectionSm,
    "wt-container": t.spacing.container,
    "wt-gutter": t.spacing.gutter,
    "wt-header": t.spacing.header,
    "wt-duration-fast": t.motion.durationFast,
    "wt-duration-base": t.motion.durationBase,
    "wt-easing": t.motion.easing,
  };
  const shadows = (s: Tokens["shadow"]["light"]) => ({
    "wt-shadow-sm": s.sm,
    "wt-shadow-md": s.md,
    "wt-shadow-lg": s.lg,
  });

  return (
    `:root{color-scheme:light;${declarations({ ...shared, ...t.colors.light, ...shadows(t.shadow.light) })}}` +
    `.dark{color-scheme:dark;${declarations({ ...t.colors.dark, ...shadows(t.shadow.dark) })}}`
  );
}
