/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        // 中广核品牌色系
        brand: {
          // 深海蓝 - 主色调
          deep: "#0A2540",
          // 科技蓝
          tech: "#1E5AA8",
          // 亮蓝
          light: "#3B82F6",
          // 极浅蓝背景
          mist: "#EAF2FB",
        },
        // 青绿强调色
        accent: {
          DEFAULT: "#00B8A9",
          light: "#5EEAD4",
          dark: "#0F766E",
        },
        // 琥珀预警色
        amber: {
          DEFAULT: "#F5A623",
          light: "#FCD34D",
        },
        // 等级语义色
        grade: {
          a: "#DC2626", // A级 - 红
          b: "#F5A623", // B级 - 琥珀
          c: "#3B82F6", // C级 - 蓝
        },
        // 背景与表面
        surface: {
          DEFAULT: "#F7F9FC",
          card: "#FFFFFF",
          dark: "#0A2540",
        },
      },
      fontFamily: {
        sans: ['"Noto Sans SC"', '"Source Han Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', '"SF Mono"', "Menlo", "monospace"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(10, 37, 64, 0.06), 0 1px 2px -1px rgba(10, 37, 64, 0.04)",
        "card-hover": "0 8px 24px -4px rgba(10, 37, 64, 0.12), 0 4px 8px -2px rgba(10, 37, 64, 0.06)",
        glow: "0 0 0 1px rgba(30, 90, 168, 0.1), 0 4px 16px rgba(30, 90, 168, 0.12)",
      },
      animation: {
        "pulse-slow": "pulse 2.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.4s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
