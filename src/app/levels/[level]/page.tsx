import { levels, LevelKey } from "@/data/levels";
import LessonsGrid from "@/components/levels/LessonsGrid";
import Link from "next/link";

export default async function LevelPage({
  params,
}: {
  params: Promise<{ level: LevelKey }>;
}) {

  const { level } = await params;

  const levelData = levels[level];

  if (!levelData)
    return <div className="text-center py-20">المستوى غير موجود</div>;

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
          {levelData.title}
        </h1>
      </section>

      {/* Content Section */}
      <section className="bg-cream py-20 min-h-screen bg-[url('/MainBackground.webp')]">

        {"subLevels" in levelData ? (

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">

            {levelData.subLevels.map((sub) => (

              <Link
                key={sub.slug}
                href={`/levels/${level}/${sub.slug}`}
                className="
                bg-white
                p-10
                rounded-xl
                shadow-lg
                text-center
                hover:scale-105
                transition
                cursor-pointer
                "
              >

                <h3 className="text-2xl font-bold text-primary">
                  {sub.title}
                </h3>

              </Link>

            ))}

          </div>

        ) : (

          <LessonsGrid lessons={levelData.lessons} />

        )}

      </section>

    </main>
  );
}