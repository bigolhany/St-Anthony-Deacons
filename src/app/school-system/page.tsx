"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";



export default function SchoolSystem() {
  return (
    <main className="bg-cream">

      {/* ================= HERO ================= */}

      <section
  className="
    relative
    h-[55vh]
    flex
    items-center
    justify-center
    text-white
    overflow-hidden
  "
>

  {/* Pattern Background */}
  <div
    className="
      absolute inset-0
      bg-[url('/test.jpg')]
      bg-repeat
      bg-[length:260px]
      opacity-30
    "
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/50" />

  {/* Title */}
  <h1 className="
    relative z-10
    text-4xl md:text-6xl
    font-bold
    text-center
  ">
    نظام مدرسة الشمامسة
  </h1>

</section>


      {/* ================= CONTENT ================= */}

      <section
        className="
        py-28
        bg-[url('/test.jpg')]
        bg-repeat
        bg-[length:300px]
        relative
      "
      >
        <div className="absolute inset-0 bg-cream/90" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 space-y-28">

          <AnimatedSection
            title="نظام المستويات"
            text={`تنقسم الدراسة داخل مدرسة الشمامسة إلى عدة مستويات متدرجة تبدأ بالمستوى التمهيدي للأطفال ثم المستويات التعليمية المختلفة حتى الوصول إلى مستوى الخدام، وذلك بهدف إعداد شماس قادر على الخدمة الكنسية بروح وفهم صحيح.`}
          />

          <AnimatedSection
            title="المواد الدراسية"
            text={`تهدف المدرسة إلى تقديم تعليم كنسي متكامل يشمل الألحان القبطية، الطقوس الكنسية، واللغة القبطية، مما يساعد الدارس على فهم روح العبادة والخدمة داخل الكنيسة.`}
          />

          <AnimatedSection
            title="نظام الرسامات"
            text={`تتم الرسامات الكنسية وفق لائحة محددة بالتنسيق مع الأسقف العام والمدبر الروحي لأسرة الشمامسة. يتم رسامة الإبصالتس بعد اجتياز المستوى الثالث، ثم رتبة الأغنسطس بعد اجتياز المستوى السابع بنسبة نجاح لا تقل عن 75٪.`}
          />

          <AnimatedSection
            title="نظام الدراسة"
            text={`تنقسم السنة الدراسية إلى ثلاثة فصول دراسية تبدأ في الأسبوع الثاني من شهر أكتوبر وتنتهي في الأسبوع الثاني من شهر سبتمبر، مع متابعة مستمرة لمستوى الدارسين روحياً وتعليمياً.`}
          />

          <AnimatedSection
            title="ملاحظات عامة"
            text={`يوجد استمارة تقديم إلكترونية وورقية للالتحاق بالمدرسة، ويتم إصدار كارنيه لكل دارس. كما تقدم المدرسة كورسات صيفية ومشروعات جماعية تهدف إلى تنمية روح القيادة والعمل الجماعي.`}
          />

        </div>
      </section>

    </main>
  );
}