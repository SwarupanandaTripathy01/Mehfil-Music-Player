"use client";

import { useCallback, useEffect, useState } from "react";
import YouTubePlayer from "./YouTubePlayer";

type SongInfo = {
  title: string;
  artist: string;
  thumbnail: string;
  currentTrack: number;
  totalTracks: number;
};

const EMPTY_SONG: SongInfo = {
  title: "Your Music",
  artist: "YouTube Playlist",
  thumbnail: "",
  currentTrack: 0,
  totalTracks: 0,
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "00:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

export default function MusicPlayer() {
  const [player, setPlayer] = useState<YT.Player | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);

  const [song, setSong] = useState<SongInfo>(EMPTY_SONG);

  const [currentTime, setCurrentTime] = useState(0);

  const [duration, setDuration] = useState(0);

  const updateSongInfo = useCallback((youtubePlayer: YT.Player) => {
    const videoData = youtubePlayer.getVideoData();

    const playlist = youtubePlayer.getPlaylist();

    const playlistIndex = youtubePlayer.getPlaylistIndex();

    if (!videoData) return;

    setSong({
      title: videoData.title || "Unknown title",

      artist: videoData.author || "YouTube",

      thumbnail: videoData.video_id
        ? `https://i.ytimg.com/vi/${videoData.video_id}/hqdefault.jpg`
        : "",

      currentTrack:
        playlistIndex >= 0 ? playlistIndex + 1 : 1,

      totalTracks: playlist?.length || 0,
    });
  }, []);

  const handlePlayerReady = useCallback(
    (youtubePlayer: YT.Player) => {
      setPlayer(youtubePlayer);

      updateSongInfo(youtubePlayer);
    },
    [updateSongInfo]
  );

  const handleStateChange = useCallback(
    (event: YT.OnStateChangeEvent) => {
      if (event.data === 1) {
        setIsPlaying(true);
        updateSongInfo(event.target);

        setDuration(event.target.getDuration());
      }

      if (event.data === 2) {
        setIsPlaying(false);
      }

      if (event.data === 0) {
        setIsPlaying(false);
      }
    },
    [updateSongInfo]
  );

  /*
   * Update the progress every 500ms.
   */
  useEffect(() => {
    if (!player || !isPlaying) {
      return;
    }

    const interval = window.setInterval(() => {
      const current = player.getCurrentTime();
      const total = player.getDuration();

      setCurrentTime(current);
      setDuration(total);
    }, 500);

    return () => {
      window.clearInterval(interval);
    };
  }, [player, isPlaying]);

  const handlePlayPause = () => {
    if (!player) return;

    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  };

  const handlePrevious = () => {
  if (!player) return;

  setCurrentTime(0);
  setDuration(0);

 
};

  const handleNext = () => {
    if (!player) return;

    setCurrentTime(0);
    setDuration(0);

    player.nextVideo();
  };

  const progressPercentage =
    duration > 0
      ? Math.min((currentTime / duration) * 100, 100)
      : 0;

  const handleSeek = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (!player || duration <= 0) return;

    const newTime = Number(event.target.value);

    player.seekTo(newTime, true);

    setCurrentTime(newTime);
  };

  return (
    <>
      <YouTubePlayer
        onReady={handlePlayerReady}
        onStateChange={handleStateChange}
      />

      <section className="music-player">
        {song.thumbnail ? (
          <img
            className="album-art"
            src={song.thumbnail}
            alt=""
          />
        ) : (
          <div className="album-art" />
        )}

        <div className="song-details">
          <h1 className="song-title">
            {song.title}
          </h1>

          <p className="song-artist">
            {song.artist}
          </p>

          <div className="progress-area">
            <span className="time">
              {formatTime(currentTime)}
            </span>

            <input
               className="progress-slider"
  type="range"
  min="0"
  max={duration || 0}
  step="0.1"
  value={currentTime}
  onChange={handleSeek}
  aria-label="Seek through song"
  style={{
    background: `linear-gradient(
      to right,
      #81D1D0 0%,
      #81D1D0 ${progressPercentage}%,
      rgba(245, 240, 230, 0.16) ${progressPercentage}%,
      rgba(245, 240, 230, 0.16) 100%
    )`,
  }}
            />

            <span className="time">
              {formatTime(duration)}
            </span>
          </div>
        </div>

       <div className="player-controls">
  <button
    className="player-button"
    aria-label="Previous track"
    onClick={handlePrevious}
  >
    ⏮
  </button>

  <button
    className="player-button play-button"
    aria-label={isPlaying ? "Pause" : "Play"}
    onClick={handlePlayPause}
  >
    {isPlaying ? "❚❚" : "▶"}
  </button>

  <button
    className="player-button"
    aria-label="Next track"
    onClick={handleNext}
  >
    ⏭
  </button>
</div>

        <span className="track-number">
          {song.currentTrack > 0
            ? `${song.currentTrack} / ${song.totalTracks}`
            : "-- / --"}
        </span>
      </section>
    </>
  );
}