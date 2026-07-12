"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type Props = {
  title: string;
  description: string;
  image: string;
};

export default function LevelCard({
  title,
  description,
  image,
}: Props) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden shadow-md"
    >

      {/* ===== Portrait Image ===== */}
      <div className="relative w-full">

  <Image
    src={image}
    alt={title}
    width={500}
    height={700}
    className="w-full h-auto"
  />

</div>

      {/* ===== Content ===== */}
      <div className="p-5 text-center flex-1">

        <h3 className="text-primary text-xl font-bold mb-2">
          {title}
        </h3>

        <p className="text-gray-600 leading-relaxed text-sm">
          {description}
        </p>

      </div>

    </motion.div>
  );
}