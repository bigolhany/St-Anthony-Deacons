"use client";

type Lesson = {
  id: number;
  title: string;
  youtubeId: string;
};

type Props = {
  lesson: Lesson;
  onClick: () => void;
};

export default function LessonCard({ lesson, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className="
        cursor-pointer
        rounded-xl
        overflow-hidden
        shadow-lg
        hover:scale-105
        transition
        bg-white
      "
    >
      <img
        loading="lazy"
        src={`https://img.youtube.com/vi/${lesson.youtubeId}/hqdefault.jpg`}
        className="w-full"
      />

      <div className="p-4 text-center font-semibold">
        {lesson.title}
      </div>
    </div>
  );
}