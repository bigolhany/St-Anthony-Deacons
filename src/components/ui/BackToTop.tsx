"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function BackToTop() {

  // هل الزرار يظهر ولا لا
  const [visible, setVisible] = useState(false);

  // مراقبة scroll
  useEffect(() => {

    const toggleVisibility = () => {
      // يظهر بعد النزول 300px
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () =>
      window.removeEventListener("scroll", toggleVisibility);

  }, []);

  // عند الضغط يرجع لفوق
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth", // حركة ناعمة
    });
  };

  // لو مش visible ما يظهرش
  if (!visible) return null;

  return (
    <motion.button
      onClick={scrollToTop}

      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}

      className="
        fixed
        bottom-6
        left-6
        z-50
        bg-accent
        text-primary
        w-12
        h-12
        rounded-full
        shadow-lg
        flex
        items-center
        justify-center
        hover:scale-110
        transition
      "
    >
      ↑
    </motion.button>
  );
}