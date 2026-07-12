import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import GalleryPreview from "@/components/sections/GalleryPreview";
import Hero from "@/components/sections/Hero";
import Levels from "@/components/sections/Levels";
import Statistics from "@/components/sections/Statistics";


// const delay = (ms: number) =>
//   new Promise((resolve) => setTimeout(resolve, ms));

// export default async function GalleryPage() {

//   // 👇 delay وهمي للتجربة فقط
//   await delay(4000);

//   return (
//     <div>
//       Gallery Page
//     </div>
//   );
// }

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <GalleryPreview />
      <Levels />
      <Statistics />  
      <Contact />
    </main>
  );
}