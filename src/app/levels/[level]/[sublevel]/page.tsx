import { levels } from "@/data/levels";
import LessonsGrid from "@/components/levels/LessonsGrid";

export default async function SubLevelPage({
  params,
}: {
  params: Promise<{ level: string; sublevel: string }>;
}) {

  const { level, sublevel } = await params;

  const levelData = levels[level as keyof typeof levels];

  const sub =
    levelData && "subLevels" in levelData
      ? levelData.subLevels.find((s) => s.slug === sublevel)
      : null;

  if (!sub)
    return <div className="text-center py-20">غير موجود</div>;

  return (
    <main>

      {/* Hero Section */}
      <section
        className="h-[45vh] flex items-center justify-center text-white relative"
        style={{
          backgroundImage: "url('/MainBackground.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <h1 className="relative z-10 text-5xl font-bold">
          {sub.title}
        </h1>
      </section>
      {"subLevels" in levelData && (

  <div className="flex justify-center gap-6 py-10">

    {levelData.subLevels.map((s) => {

      const active = s.slug === sublevel;

      return (

        <a
          key={s.slug}
          href={`/levels/${level}/${s.slug}`}
          className={`
            px-6 py-2 rounded-full font-semibold transition
            ${active
              ? "bg-primary text-white"
              : "bg-white text-primary hover:bg-primary hover:text-white"}
          `}
        >
          {s.title}
        </a>

      );

    })}

  </div>

)}

      {/* Lessons Section */}
      <section className="bg-cream py-20 min-h-screen bg-[url('/MainBackground.webp')]">

        <LessonsGrid lessons={sub.lessons} />

      </section>

    </main>
  );
}