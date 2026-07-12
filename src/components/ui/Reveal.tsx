"use client";

import { motion } from "framer-motion";

type Props = {
  children: React.ReactNode;
};

export default function Reveal({ children }: Props) {
  return (

    <motion.div
      // العنصر يبدأ مختفي
      initial={{ opacity: 0, y: 60 }}

      // يظهر لما يدخل الشاشة
      whileInView={{ opacity: 1, y: 0 }}

      // يظهر مرة واحدة فقط
      viewport={{ once: true }}

      // سرعة الحركة
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>

  );
}