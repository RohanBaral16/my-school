import type { Config } from "tailwindcss";
import daisyui from "daisyui";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  // We cast to 'any' here because 'daisyui' is a custom property 
  // not defined in the standard Tailwind 'Config' type.
} as any; 

export default config;