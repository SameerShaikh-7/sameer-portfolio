import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#003B32",
        "primary-container": "#075548",
        "on-primary": "#ffffff",
        "on-primary-container": "#DDF5EC",
        "primary-fixed": "#DDF5EC",
        "primary-fixed-dim": "#A7DFCB",
        "on-primary-fixed": "#003B32",
        "on-primary-fixed-variant": "#075548",
        "inverse-primary": "#059669",

        "secondary": "#075548",
        "secondary-container": "#DDF5EC",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#163D36",
        "secondary-fixed": "#DDF5EC",
        "secondary-fixed-dim": "#B8E6D6",
        "on-secondary-fixed": "#003B32",
        "on-secondary-fixed-variant": "#075548",

        "tertiary": "#059669",
        "tertiary-container": "#075548",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#DDF5EC",
        "tertiary-fixed": "#DDF5EC",
        "tertiary-fixed-dim": "#A7DFCB",
        "on-tertiary-fixed": "#003B32",
        "on-tertiary-fixed-variant": "#075548",

        "background": "#EFFBF7",
        "surface": "#EFFBF7",
        "surface-bright": "#EFFBF7",
        "surface-dim": "#DDF5EC",
        "surface-variant": "#DDF5EC",
        "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#DDF5EC",
        "surface-container": "#DDF5EC",
        "surface-container-high": "#DDF5EC",
        "surface-container-highest": "#CDEEE2",
        "surface-tint": "#059669",
        "inverse-surface": "#003B32",
        "inverse-on-surface": "#EFFBF7",

        "on-background": "#163D36",
        "on-surface": "#163D36",
        "on-surface-variant": "#647873",
        "outline": "#647873",
        "outline-variant": "#C5DED5",

        "error": "#ba1a1a",
        "error-container": "#ffdad6",
        "on-error": "#ffffff",
        "on-error-container": "#93000a"
      },
      borderRadius: { "DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px" },
      spacing: { "space-2xl": "4rem", "margin-mobile": "1.25rem", "space-3xl": "6rem", "gutter": "1.5rem", "space-xs": "0.25rem", "space-lg": "1.5rem", "margin": "4rem", "space-sm": "0.5rem", "space-xl": "2.5rem", "gutter-mobile": "1rem", "space-md": "1rem" },
      fontFamily: {
        "display-hero": [ "var(--font-jakarta)", "'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif" ],
        "headline-lg": [ "var(--font-jakarta)", "'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif" ],
        "label-caps": [ "var(--font-jakarta)", "'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif" ],
        "body-md": [ "var(--font-inter)", "Inter", "system-ui", "-apple-system", "sans-serif" ],
        "headline-sm": [ "var(--font-jakarta)", "'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif" ],
        "display-hero-mobile": [ "var(--font-jakarta)", "'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif" ],
        "body-sm": [ "var(--font-inter)", "Inter", "system-ui", "-apple-system", "sans-serif" ],
        "headline-xl": [ "var(--font-jakarta)", "'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif" ],
        "headline-md": [ "var(--font-jakarta)", "'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif" ],
        "label-md": [ "var(--font-jakarta)", "'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif" ],
        "headline-xl-mobile": [ "var(--font-jakarta)", "'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif" ],
        "body-lg": [ "var(--font-inter)", "Inter", "system-ui", "-apple-system", "sans-serif" ]
      },
      fontSize: {
        "display-hero": [ "96px", { "lineHeight": "96px", "letterSpacing": "-0.04em", "fontWeight": "800" } ], "headline-lg": [ "36px", { "lineHeight": "44px", "letterSpacing": "-0.02em", "fontWeight": "700" } ], "label-caps": [ "12px", { "lineHeight": "16px", "letterSpacing": "0.12em", "fontWeight": "700" } ], "body-md": [ "16px", { "lineHeight": "24px", "fontWeight": "400" } ], "headline-sm": [ "20px", { "lineHeight": "28px", "fontWeight": "600" } ], "display-hero-mobile": [ "48px", { "lineHeight": "52px", "letterSpacing": "-0.03em", "fontWeight": "800" } ], "body-sm": [ "14px", { "lineHeight": "20px", "fontWeight": "400" } ], "headline-xl": [ "56px", { "lineHeight": "64px", "letterSpacing": "-0.03em", "fontWeight": "700" } ], "headline-md": [ "24px", { "lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600" } ], "label-md": [ "14px", { "lineHeight": "20px", "fontWeight": "600" } ], "headline-xl-mobile": [ "36px", { "lineHeight": "44px", "letterSpacing": "-0.02em", "fontWeight": "700" } ], "body-lg": [ "18px", { "lineHeight": "28px", "fontWeight": "400" } ]
      }
    }
  }
};

export default config;
