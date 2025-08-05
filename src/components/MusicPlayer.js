import React, { useState, useRef, useEffect } from "react";

import "./MusicPlayer.css";

const playlist = [
  {
    title: "Dreamwalk",
    artist: "Lo-Fi Beats",
    cover: "https://via.placeholder.com/300x300?text=Dreamwalk",
    audio: "/music/dreamwalk.mp3",
  },
  {
    title: "Chillhop Drive",
    artist: "Synth Breeze",
    cover: "https://via.placeholder.com/300x300?text=Chillhop+Drive",
    audio: "/music/chillhop.mp3",
  },
  {
    title: "Rainy Mood",
    artist: "Night Jazz",
    cover: "https://via.placeholder.com/300x300?text=Rainy+Mood",
    audio: "/music/rainy.mp3",
  },
];

export default function MusicPlayer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);

  const currentSong = playlist[currentIndex];

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    setProgress((audio.currentTime / audio.duration) * 100);
  };

  const handleEnded = () => {
    const next = (currentIndex + 1) % playlist.length;
    setCurrentIndex(next);
    setProgress(0);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play();
    }
  }, [currentIndex]);

  return (
    <div className="music-player">
      <img src={currentSong.cover} alt="cover" className="cover" />
      <h2>{currentSong.title}</h2>
      <p>{currentSong.artist}</p>
      <audio
        ref={audioRef}
        src={currentSong.audio}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      ></audio>

      <div className="progress-bar">
        <div className="progress" style={{ width: `${progress}%` }}></div>
      </div>

      <button className="play-button" onClick={togglePlay}>
        {isPlaying ? "⏸ Pause" : "▶ Play"}
      </button>

      <div className="playlist">
        {playlist.map((song, index) => (
          <div
            key={index}
            className={`playlist-item ${
              index === currentIndex ? "active" : ""
            }`}
            onClick={() => {
              setCurrentIndex(index);
              setProgress(0);
            }}
          >
            {song.title} – {song.artist}
          </div>
        ))}
      </div>
    </div>
  );
}
