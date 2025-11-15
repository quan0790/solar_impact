import { useEffect, useState } from "react";

const videos = [
  
  "https://videos.pexels.com/video-files/855102/855102-hd_1920_1080_30fps.mp4",
  "https://videos.pexels.com/video-files/13832848/13832848-hd_1920_1080_30fps.mp4" // time-lapse clouds over solar panels
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % videos.length);
    }, 5000); // change video every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Layer */}
      <div className="absolute inset-0 z-0">
        {videos.map((video, index) => (
          <video
            key={index}
            src={video}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-\[1500ms\] transform scale-100 ${
              index === current
                ? "opacity-100 scale-105 transition-all duration-\[8000ms\] ease-in-out"
                : "opacity-0 scale-100"
            }`}
          />
        ))}

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Powering Communities<br />With Clean Solar Energy
        </h1>
        <p className="text-xl md:text-2xl text-white mb-8">
          Affordable, community-based solar solutions
        </p>
      </div>
    </section>
  );
}
