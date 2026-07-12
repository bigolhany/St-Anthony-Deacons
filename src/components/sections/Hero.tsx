"use client";

// motion للـ animations
import { motion } from "framer-motion";
import Link from "next/dist/client/link";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">

      {/* ===== Background Image ===== */}
      
      {/* بنستخدم div بدل img عشان نتحكم في overlay بسهولة */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/hero.webp')",}}
        />

      {/* ===== Dark Overlay ===== */}
      {/* بيخلي النص واضح فوق الصورة */}
      <div className="absolute inset-0 bg-black/60" />

      {/* ===== Content ===== */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-4">

        {/* Animated Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }} // بداية العنصر
          animate={{ opacity: 1, y: 0 }} // بعد الظهور
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-bold leading-relaxed"
        >
          مدرسة القديس أنطونيوس للشمامسة
        </motion.h1>

        {/* Animated Description */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-6 max-w-2xl text-lg md:text-xl text-gray-200"
        >
          مدرسة ومكتبة إلكترونية تهدف إلى خدمة الشمامسة
          وتعليم الألحان الكنسية لكل الأعمار داخل كنيستنا.
        </motion.p>

        {/* CTA Button */}
        <Link href="/school-system" prefetch={false}>
        <motion.button
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="
            mt-8
            bg-accent
            text-primary
            px-8 py-3
            rounded-full
            font-semibold
            hover:scale-105
            transition
          "
        >
          تعرف علينا
        </motion.button>
        </Link>

      </div>
    </section>
  );
}