import type { Config } from "tailwindcss";

const config: Config = {
  // الأماكن اللي Tailwind يدور فيها على classes
  // مهم جدًا عشان يعمل tree-shaking ويشيل CSS الغير مستخدم
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        // اللون الأساسي للموقع (النيلي الروحاني)
        primary: "#0F1C2E",

        // الذهبي الكنسي (accent color)
        accent: "#C9A227",

        // الخلفية البيج الهادية
        cream: "#F4F1E8",

        // الأحمر الهادئ بدل الأحمر الفاقع
        burgundy: "#7B1E1E",
      },
    },
  },

  // plugins إضافية (هنضيف فيها حاجات قدام)
  plugins: [],
};

export default config;