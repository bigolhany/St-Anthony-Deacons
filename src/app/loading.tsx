"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="h-screen w-full flex items-center justify-center bg-white">

      <motion.div
        animate={{
          rotateY: [0, 180, 360],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
          ease: "easeInOut",
        }}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        <Image
          src="/logo-dark.png"
          alt="Loading"
          width={120}
          height={120}
          priority
        />
      </motion.div>

    </div>
  );
}