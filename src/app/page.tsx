"use client";

import { useEffect, useState } from "react";
import MusicPlayer from "@/components/MusicPlayer";

export default function Home() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const time = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const date = now.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <main className="music-scene">
      <div className="scene-overlay" />

      <div className="date-time">
        <div className="current-time">{time}</div>
        <div className="current-date">{date}</div>
      </div>

      <header className="site-title">
        <h1>MEHFIL</h1>
      </header>

      <div className="scene-content">
        <MusicPlayer />
      </div>
    </main>
  );
}