"use client";

import Link from "next/link";
import { motion, useAnimationControls } from "framer-motion";
import { useEffect } from "react";

export default function GalleryPreview() {

  const controls = useAnimationControls();

  const images = [
    "/gallery1.webp",
    "/gallery2.webp",
    "/gallery3.webp",
    "/gallery4.webp",
    "/gallery5.webp",
    "/gallery6.webp",
    "/gallery7.webp",
  ];

  // تشغيل الحركة أول ما الصفحة تفتح
  useEffect(() => {
    controls.start({
      x: "1500px",
      transition: {
        duration: 30,
        ease: "linear",
        repeat: Infinity,
      },
    });
  }, []);

  // عند hover → بطّأ الحركة
  const slowMotion = () => {
    controls.start({
      x: "1500px",
      transition: {
        duration: 60,
        ease: "linear",
        repeat: Infinity,
      },
    });
  };

  // عند خروج الماوس → رجع السرعة
  const normalSpeed = () => {
    controls.start({
      x: "1500px",
      transition: {
        duration: 25,
        ease: "linear",
        repeat: Infinity,
      },
    });
  };

  return (
    <Link href="/gallery">

      <section
        className="relative w-full h-[350px] overflow-hidden cursor-pointer"
        onMouseEnter={slowMotion}
        onMouseLeave={normalSpeed}
      >

        <motion.div
          animate={controls}
          className="flex absolute inset-0"
        >
          {[...images, ...images, ...images].map((img, index) => (
            <img
              key={index}
              src={img}
              className="
                h-full w-[400px]
                flex-shrink-0
                object-cover
                opacity-80
                hover:scale-105
                hover:opacity-100
                transition duration-700
              "
            />
          ))}
        </motion.div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Text */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center">
          <h2 className="text-4xl font-bold mb-4">
            معرض مدرسة الشمامسة
          </h2>

          <p className="text-lg">
            شاهد لحظات الخدمة والتعلم داخل المدرسة
          </p>
        </div>

      </section>

    </Link>
  );
}