import Reveal from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import Counter from "../Counter";

export default function About() {
  return (
    <section className="bg-cream py-24"
    style={{backgroundImage:"url('/MainBackground.webp')",
            // backgroundRepeat:"repeat",
    }}>

         <Container>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start px-4">

        {/* Image */}
        <Reveal>
          <img
            src="/Gemini_Generated_Image_299lfj299lfj299l.png"
            alt="عن مدرسة الشمامسة"
            className="rounded-xl shadow-lg"
          />
        </Reveal>

        {/* Text */}
        <Reveal>
          <div>
            <h2 className="text-primary text-3xl font-bold mb-6">
              عن المدرسة
            </h2>

            <p className="text-gray-700 leading-loose text-lg">
              مدرسة القديس أنطونيوس للشمامسة تهدف إلى تعليم الألحان
              الكنسية وتنمية الحياة الروحية والخدمية لكل الأعمار داخل
             مدرسة القديس أنطونيوس للشمامسة تهدف إلى تعليم الألحان الكنسية وتنمية الحياة الروحية والخدمية لكل الأعمار داخل كنيسة الأنبا أنطونيوس بشبرا
             مدرسة القديس أنطونيوس للشمامسة تهدف إلى تعليم الألحان الكنسية وتنمية الحياة الروحية والخدمية لكل الأعمار داخل كنيسة الأنبا أنطونيوس بشبرا
             مدرسة القديس أنطونيوس للشمامسة تهدف إلى تعليم الألحان الكنسية وتنمية الحياة الروحية والخدمية لكل الأعمار داخل كنيسة الأنبا أنطونيوس بشبرا
             
             مدرسة القديس أنطونيوس للشمامسة تهدف إلى تعليم الألحان الكنسية وتنمية الحياة الروحية والخدمية لكل الأعمار داخل كنيسة الأنبا أنطونيوس بشبرا
             مدرسة القديس أنطونيوس للشمامسة تهدف إلى تعليم الألحان الكنسية وتنمية الحياة الروحية والخدمية لكل الأعمار داخل كنيسة الأنبا أنطونيوس بشبرا كنيسة الأنبا أنطونيوس بشبرا.
            </p>
          </div>
        </Reveal>

      </div>

    
        </Container>

    </section>
  );
}