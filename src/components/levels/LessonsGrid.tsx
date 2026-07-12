"use client";

import { useState } from "react";
import LessonCard from "./LessonCard";
import VideoModal from "./VideoModal";

type Lesson = {
  id: number;
  title: string;
  youtubeId: string;
};

type Props = {
  lessons: Lesson[];
};

export default function LessonsGrid({ lessons }: Props) {
  const [video, setVideo] = useState<string | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 px-6 pb-24">
        {lessons.map((lesson) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            onClick={() => setVideo(lesson.youtubeId)}
          />
        ))}
      </div>

      {video && (
        <VideoModal
          videoId={video}
          onClose={() => setVideo(null)}
        />
      )}
    </>
  );
}