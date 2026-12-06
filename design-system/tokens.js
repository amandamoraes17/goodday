/**
 * Gooday Design System — JavaScript Tokens
 * Importável tanto no frontend React quanto em scripts/templates JS no backend.
 */

export const goodayTokens = {
  brand: {
    name: "Gooday",
    tagline: "Atividades físicas que viram encontros reais e amizades de verdade.",
  },

  colors: {
    bg: "#000000",
    bgAlt: "#040406",
    surface: "#101011",
    surfaceElevated: "#141417",
    surfaceHover: "#18181C",

    violet: {
      100: "#EBD9FF",
      300: "#B983F5",
      500: "#A956F5",
      600: "#6B2BC4",
      700: "#551CA7",
      900: "#3D0969",
      glow: "#100518",
    },

    orange: {
      400: "#FFAA61",
      500: "#FA923C",
      700: "#BF775C",
    },

    semantic: {
      success: "#22C55E",
      danger: "#EF4444",
      info: "#B983F5",
    },

    text: {
      primary: "#FFFFFF",
      soft: "#A1A1AA",
      muted: "#666666",
      ghost: "rgba(255, 255, 255, 0.4)",
    },

    border: {
      default: "#1F1F23",
      strong: "#2E2E36",
    },
  },

  typography: {
    fontSans: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
    fontMono: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    scale: {
      display: { size: "clamp(40px, 7.5vw, 84px)", weight: 700, lineHeight: 1.02, tracking: "-0.03em" },
      h2: { size: "clamp(28px, 4.5vw, 48px)", weight: 600, lineHeight: 1.08, tracking: "-0.025em" },
      h3: { size: "clamp(22px, 3vw, 30px)", weight: 600, lineHeight: 1.2, tracking: "-0.02em" },
      lead: { size: "clamp(17px, 2vw, 20px)", weight: 400, lineHeight: 1.55, tracking: "0" },
      body: { size: "16px", weight: 400, lineHeight: 1.6, tracking: "0" },
      sm: { size: "14px", weight: 400, lineHeight: 1.5, tracking: "0" },
      eyebrow: { size: "12px", weight: 700, lineHeight: 1.4, tracking: "0.18em" },
      cta: { size: "13px", weight: 700, lineHeight: 1.2, tracking: "0.04em" },
    },
  },

  spacing: {
    1: "4px",
    2: "8px",
    3: "16px",
    4: "24px",
    5: "32px",
    6: "48px",
    7: "64px",
    8: "96px",
  },

  radius: {
    none: "0px",
    sm: "2px",
    full: "999px",
  },

  effects: {
    gradients: {
      button: "linear-gradient(180deg, #551CA7 0%, #3D0969 100%)",
      buttonEnergy: "linear-gradient(180deg, #FA923C 0%, #D96B1F 100%)",
      progress: "linear-gradient(90deg, #A956F5 0%, #FA923C 100%)",
      card: "linear-gradient(150deg, #141417 0%, #000000 72%)",
      mark: "linear-gradient(180deg, #EBD9FF 0%, #A956F5 100%)",
    },
    shadows: {
      glowViolet: "0 0 24px 6px rgba(169, 86, 245, 0.45)",
      glowOrange: "0 0 40px rgba(250, 146, 60, 0.28)",
    },
  },

  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1100px",
  },
};

export default goodayTokens;
