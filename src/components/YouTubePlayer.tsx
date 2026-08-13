"use client";

import { useEffect, useRef } from "react";
import { PLAYLIST_ID } from "@/config/playlist";

type YouTubePlayerProps = {
  onReady?: (player: YT.Player) => void;
  onStateChange?: (state: YT.OnStateChangeEvent) => void;
  onError?: (error: YT.OnErrorEvent) => void;
};

export default function YouTubePlayer({
  onReady,
  onStateChange,
  onError,
}: YouTubePlayerProps) {
  const playerRef = useRef<YT.Player | null>(null);

  useEffect(() => {
    let isMounted = true;

    const createPlayer = () => {
      if (!isMounted) return;

      playerRef.current = new YT.Player("youtube-player", {
        width: "1",
        height: "1",

        playerVars: {
          listType: "playlist",
          list: PLAYLIST_ID,
          autoplay: 0,
          controls: 0,
          playsinline: 1,
          rel: 0,
        },

        events: {
          onReady: (event) => {
            onReady?.(event.target);
          },

          onStateChange: (event) => {
            onStateChange?.(event);
          },

          onError: (event) => {
            onError?.(event);
          },

          onAutoplayBlocked: () => {
            console.info("YouTube autoplay was blocked by the browser.");
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      window.onYouTubeIframeAPIReady = createPlayer;

      const script = document.createElement("script");

      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;

      document.body.appendChild(script);
    }

    return () => {
      isMounted = false;

      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [onReady, onStateChange, onError]);

  return (
    <div
      id="youtube-player"
      aria-hidden="true"
      style={{
        position: "absolute",
        width: "1px",
        height: "1px",
        overflow: "hidden",
        opacity: 0,
        pointerEvents: "none",
      }}
    />
  );
}