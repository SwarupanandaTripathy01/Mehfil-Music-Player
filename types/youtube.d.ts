declare namespace YT {
  interface Player {
    playVideo(): void;
    pauseVideo(): void;
    stopVideo(): void;

    nextVideo(): void;

    seekTo(seconds: number, allowSeekAhead?: boolean): void;

    getCurrentTime(): number;
    getDuration(): number;

    getPlaylist(): string[];
    getPlaylistIndex(): number;

    getVideoData(): {
  video_id: string;
  author: string;
  title: string;
};

    getVolume(): number;
    setVolume(volume: number): void;

    mute(): void;
    unMute(): void;
    isMuted(): boolean;

    destroy(): void;
  }

  interface OnStateChangeEvent {
    target: Player;
    data: number;
  }

  interface OnErrorEvent {
    target: Player;
    data: number;
  }

  interface PlayerOptions {
    width?: string;
    height?: string;

    playerVars?: {
      listType?: string;
      list?: string;
      autoplay?: number;
      controls?: number;
      playsinline?: number;
      rel?: number;
    };

    events?: {
      onReady?: (event: {
        target: Player;
      }) => void;

      onStateChange?: (event: OnStateChangeEvent) => void;

      onError?: (event: OnErrorEvent) => void;

      onAutoplayBlocked?: () => void;
    };
  }

  class Player {
    constructor(
      elementId: string,
      options: PlayerOptions
    );
  }
}

interface Window {
  YT: typeof YT;

  onYouTubeIframeAPIReady: (() => void) | undefined;
}

