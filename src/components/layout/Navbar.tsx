"use client"; 
// 👆 مهم لأننا هنستخدم state + scroll events

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
    const pathname = usePathname();

  // حالة لمعرفة هل المستخدم عمل scroll ولا لا
  const [scrolled, setScrolled] = useState(false);

  // حالة فتح / قفل المينيو في الموبايل
  const [menuOpen, setMenuOpen] = useState(false);

  // مراقبة الـ scroll
  useEffect(() => {

    const handleScroll = () => {
      // لو المستخدم نزل أكتر من 50px
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    // تنظيف الـ event عند unmount
    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  const navLinkClass = (path: string) =>
  `
  transition-colors duration-300
  hover:text-accent
  ${pathname === path ? "text-accent border-b-2 border-accent pb-1" : ""}
`;
  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-300
        ${scrolled
          ? "bg-primary/90 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-6"}
      `}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4">

        {/* ===== Logo ===== */}
        <Link href="/" className="flex items-center gap-3">

  {/* Logo Image */}
  <Image
    // src={scrolled ? "/logo-dark.png" : "/logo-white.png"}
    src={"/logo-white.png"}
    alt="مدرسة الشمامسة"
    width={55}
    height={55}
    priority
  />

  {/* Brand Name */}
  <span
    className={`
      font-bold text-lg transition-colors duration-300 text-white
    `}
  >
    مدرسة الشمامسة
  </span>

</Link>

        {/* ===== Desktop Menu ===== */}
        <div className="hidden md:flex gap-8 text-white font-medium">

          <Link href="/" className={navLinkClass("/")}>
  الرئيسية
</Link>

<Link href="/about" className={navLinkClass("/about")}>
  عن المدرسة
</Link>

<Link href="/levels" className={navLinkClass("/levels")}>
  المستويات
</Link>

<Link href="/contact" className={navLinkClass("/contact")}>
  تواصل معنا
</Link>

        </div>

        {/* ===== Mobile Button ===== */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-2xl"
        >
          ☰
        </button>

      </div>

      {/* ===== Mobile Menu ===== */}
      {menuOpen && (
        <div className="md:hidden bg-primary text-white flex flex-col items-center gap-4 py-6">
          <Link href="#">الرئيسية</Link>
          <Link href="#">عن المدرسة</Link>
          <Link href="#">المستويات</Link>
          <Link href="#">تواصل معنا</Link>
        </div>
      )}

    </nav>
  );
}