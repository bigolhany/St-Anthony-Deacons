"use client";

import { motion } from "framer-motion";

export default function AnimatedSection({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="text-center space-y-6"
    >
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold text-primary">
        {title}
      </h2>

      {/* Animated Highlight Line */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "80px" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="h-1 bg-accent mx-auto rounded-full"
      />

      {/* Text */}
      <p className="text-lg leading-9 text-gray-700 max-w-3xl mx-auto">
        {text}
      </p>
    </motion.div>
  );
}