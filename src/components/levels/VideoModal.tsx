"use client";

type Props = {
  videoId: string;
  onClose: () => void;
};

export default function VideoModal({ videoId, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">

      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white text-3xl"
      >
        ✕
      </button>

      <div className="w-[90%] max-w-5xl aspect-video">
        <iframe
          className="w-full h-full rounded-xl"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          allowFullScreen
        />
      </div>

    </div>
  );
}