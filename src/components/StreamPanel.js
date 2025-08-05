import React, { useState } from "react";
import "./StreamPanel.css";

export default function StreamPanel() {
  const [isLive, setIsLive] = useState(false);

  const highlights = [
    {
      title: "Epic Win 🔥",
      thumbnail: "https://via.placeholder.com/320x180?text=Epic+Win",
      views: 1240,
    },
    {
      title: "Funny Fail 😂",
      thumbnail: "https://via.placeholder.com/320x180?text=Funny+Fail",
      views: 980,
    },
    {
      title: "Clutch Moment 🎮",
      thumbnail: "https://via.placeholder.com/320x180?text=Clutch+Moment",
      views: 1440,
    },
  ];

  const stats = {
    followers: 1250,
    totalViews: 24500,
    currentGame: "Valorant",
  };

  return (
    <div className="stream-panel">
      <h2>🎮 Stream Status</h2>
      <div className={`status ${isLive ? "live" : "offline"}`}>
        {isLive ? "🔴 Live" : "⚫ Offline"}
      </div>
      <button onClick={() => setIsLive(!isLive)} className="status-button">
        {isLive ? "End Stream" : "Go Live"}
      </button>

      <h3>📺 Recent Highlights</h3>
      <div className="highlight-list">
        {highlights.map((clip, index) => (
          <div key={index} className="highlight-card">
            <img src={clip.thumbnail} alt="highlight" />
            <div className="highlight-info">
              <strong>{clip.title}</strong>
              <span>{clip.views} views</span>
            </div>
          </div>
        ))}
      </div>

      <h3>📊 Your Stats</h3>
      <ul className="stats-list">
        <li>👥 Followers: {stats.followers}</li>
        <li>👀 Total Views: {stats.totalViews}</li>
        <li>🎮 Now Playing: {stats.currentGame}</li>
      </ul>
    </div>
  );
}
