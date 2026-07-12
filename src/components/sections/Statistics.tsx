"use client";

import Counter from "@/components/Counter";

export default function Statistics() {
  return (
    <section className="bg-primary text-white py-20">

      <div className="max-w-6xl mx-auto px-4">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-16">
          إحصائيات مدرسة الشمامسة
        </h2>

        {/* Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

          <div>
            <h3 className="text-5xl font-bold">
              <Counter target={120} />+
            </h3>
            <p className="mt-2 opacity-80">شماس</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold">
              <Counter target={8} />
            </h3>
            <p className="mt-2 opacity-80">سنوات خدمة</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold">
              <Counter target={15} />
            </h3>
            <p className="mt-2 opacity-80">خادم</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold">
              <Counter target={50} />+
            </h3>
            <p className="mt-2 opacity-80">نشاط كنسى</p>
          </div>

        </div>

      </div>

    </section>
  );
}