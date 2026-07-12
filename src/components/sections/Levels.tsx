import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import LevelCard from "@/components/ui/LevelCard";
import Link from "next/link";

export default function Levels() {

  // البيانات مؤقتة (بعد كده هتيجي من DB)
  const levels = [
    {
      slug: "level1",
    title: "المستوى الأول",
    description: "تعليم أساسيات الألحان الكنسية والمبادئ الطقسية.",
    image: "/level1.webp",
    },
    {
      slug: "level2",
      title: "المستوى الثاني",
      description: "دراسة الألحان الكبيرة والتطبيق العملي داخل الكنيسة.",
      image: "/level2.webp",
    },
    {
      slug: "level3",
      title: "المستوى الثالث",
      description: "دراسة الألحان الكبيرة والتطبيق العملي داخل الكنيسة.",
      image: "/level3.webp",
    },
    {
      slug: "level4",
      title: "المستوى الرابع",
      description: "دراسة الألحان الكبيرة والتطبيق العملي داخل الكنيسة.",
      image: "/level4.webp",
    },
    {
      slug: "level5",
      title: "المستوى الخامس",
      description: "دراسة الألحان الكبيرة والتطبيق العملي داخل الكنيسة.",
      image: "/level5.webp",
    },
    {
      slug: "level6",
      title: "المستوى السادس",
      description: "دراسة الألحان الكبيرة والتطبيق العملي داخل الكنيسة.",
      image: "/level6.webp",
    },
    {
      slug: "level7",
      title: "المستوى السابع",
      description: "دراسة الألحان الكبيرة والتطبيق العملي داخل الكنيسة.",
      image: "/level7.webp",
    },
    {
      slug: "level8",
      title: "المستوى الثامن",
      description: "دراسة الألحان الكبيرة والتطبيق العملي داخل الكنيسة.",
      image: "/level8.webp",
    },
    {
      slug: "level9",
      title: "المستوى التاسع",
      description: "دراسة الألحان الكبيرة والتطبيق العملي داخل الكنيسة.",
      image: "/level9.webp",
    }
  ];

  return (
    <section className="py-24 bg-cream"
    style={{backgroundImage:"url('/MainBackground.webp')",
            // backgroundRepeat:"repeat",
    }}>

      <Container>

        {/* Section Title */}
        <Reveal>
          <h2 className="text-primary text-3xl font-bold text-center mb-16">
            مستويات مدرسة الشمامسة 
          </h2>
        </Reveal>

        {/* Cards Grid */}
        <div className="
grid
grid-cols-2
md:grid-cols-3
lg:grid-cols-4
gap-8
">
         {levels.map((level, index) => (
  <Reveal key={index}>

    <Link href={`/levels/${level.slug}`}>

      <LevelCard
        title={level.title}
        description={level.description}
        image={level.image}
      />

    </Link>

  </Reveal>
))}

        </div>

      </Container>

    </section>
  );
}