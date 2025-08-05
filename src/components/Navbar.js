import React from "react";
import "./Navbar.css";

export default function Navbar({ setPage }) {
  return (
    <nav className="navbar">
      <button onClick={() => setPage("music")}>🎵 Music</button>
      <button onClick={() => setPage("stream")}>🎮 Stream</button>
      <button onClick={() => setPage("profile")}>👤 Profile</button>
      <button onClick={() => setPage("youtube")}>📺 Video</button>
    </nav>
  );
}
