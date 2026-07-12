import Link from "next/link";
import { FaFacebookF, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-primary text-white">

      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-10 text-center md:text-right">

        {/* About */}
        <div>
          <h3 className="text-xl font-bold mb-4">
            مدرسة القديس أنطونيوس للشمامسة
          </h3>

          <p className="text-sm opacity-80 leading-7">
            تعليم الألحان الكنسية وتنمية روح الخدمة
            داخل كنيسة الأنبا أنطونيوس شبرا.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-4 text-lg">
            تواصل معنا
          </h4>

          <p className="mb-2">
            📞 01000000000
          </p>

          <p>
            ✉️ stantonydeacons@gmail.com
          </p>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-semibold mb-4 text-lg">
            تابعنا
          </h4>

          <div className="flex justify-center md:justify-start gap-4 text-2xl">

            <Link
              href="https://www.facebook.com/AnthonyDeacons"
              target="_blank"
              className="hover:text-accent transition"
            >
              <FaFacebookF />
            </Link>

            <Link
              href="https://www.youtube.com/@%D9%85%D8%AF%D8%B1%D8%B3%D8%A9%D8%A7%D9%84%D9%82%D8%AF%D9%8A%D8%B3%D8%A3%D9%86%D8%B7%D9%88%D9%86%D9%8A%D9%88%D8%B3%D9%84%D9%84%D8%B4%D9%85%D8%A7%D9%85%D8%B3%D8%A9"
              target="_blank"
              className="hover:text-accent transition"
            >
              <FaYoutube />
            </Link>

          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 py-4 text-center text-sm opacity-80">
         مدرسة القديس أنطونيوس للشمامسة  {new Date().getFullYear()} ©
      </div>

    </footer>
  );
}