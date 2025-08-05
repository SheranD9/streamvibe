import React, { useState } from "react";
import "./YouTubeViewer.css";

const API_KEY = "AIzaSyCs_hOhp0VxDMXfJgECN11h_ndR9iVr3D8"; // Replace this with your real key

export default function YouTubeViewer() {
  const [query, setQuery] = useState("");
  const [videos, setVideos] = useState([]);
  const [selectedVideoId, setSelectedVideoId] = useState(null);

  const searchVideos = async () => {
    if (!query) return;
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
        query
      )}&type=video&maxResults=5&key=${API_KEY}`
    );
    const data = await response.json();
    setVideos(data.items);
    setSelectedVideoId(null);
  };

  return (
    <div className="youtube-viewer">
      <h2>🎬 YouTube Player</h2>
      <div className="search-section">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search YouTube..."
        />
        <button onClick={searchVideos}>Search</button>
      </div>

      {selectedVideoId && (
        <div className="video-frame">
          <iframe
            width="100%"
            height="220"
            src={`https://www.youtube.com/embed/${selectedVideoId}`}
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
            title="YouTube Video"
          ></iframe>
        </div>
      )}

      <div className="video-results">
        {videos.map((video) => (
          <div
            key={video.id.videoId}
            className="video-card"
            onClick={() => setSelectedVideoId(video.id.videoId)}
          >
            <img
              src={video.snippet.thumbnails.medium.url}
              alt={video.snippet.title}
            />
            <div>
              <strong>{video.snippet.title}</strong>
              <p>{video.snippet.channelTitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
