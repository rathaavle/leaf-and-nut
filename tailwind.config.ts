/**
 * NOTE: This project uses Tailwind CSS v4, which no longer reads this file.
 * All design tokens (colors, fonts, custom utilities) are defined in
 * src/app/globals.css via the @theme directive.
 *
 * This file is kept as a reference only. It has no effect on the build.
 *
 * Color palette (applied in globals.css):
 *   deep-forest:  #183B35
 *   night-sky:    #193B50
 *   forest-green: #77A942
 *   leaf-green:   #A5D65B
 *   acorn-brown:  #A96E3B
 *   warm-wood:    #81502F
 *   cream:        #FFF0CE
 *   golden-light: #FFD66B
 *
 * Font families (applied in globals.css, variables emitted by next/font):
 *   pixel / press-start → var(--font-press-start-2p)
 *   vt323              → var(--font-vt323)
 */

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "deep-forest": "#183B35",
        "night-sky": "#193B50",
        "forest-green": "#77A942",
        "leaf-green": "#A5D65B",
        "acorn-brown": "#A96E3B",
        "warm-wood": "#81502F",
        cream: "#FFF0CE",
        "golden-light": "#FFD66B",
      },
      fontFamily: {
        pixel: ["var(--font-press-start-2p)", "monospace"],
        "press-start": ["var(--font-press-start-2p)", "monospace"],
        vt323: ["var(--font-vt323)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
