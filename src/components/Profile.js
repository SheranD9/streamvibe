import React, { useState } from "react";
import "./Profile.css";

export default function Profile() {
  const [nickname, setNickname] = useState("Gamer123");
  const [status, setStatus] = useState("Ready to stream!");
  const [editing, setEditing] = useState(false);

  return (
    <div className="profile-page">
      <img
        className="profile-avatar"
        src="https://via.placeholder.com/150x150?text=Avatar"
        alt="User Avatar"
      />

      {editing ? (
        <div className="edit-section">
          <input
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="Nickname"
          />
          <input
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            placeholder="Status"
          />
          <button onClick={() => setEditing(false)}>Save</button>
        </div>
      ) : (
        <>
          <h2>{nickname}</h2>
          <p className="status">{status}</p>
          <button onClick={() => setEditing(true)}>Edit Profile</button>
        </>
      )}

      <ul className="profile-stats">
        <li>🏆 Rank: Platinum</li>
        <li>🕒 Hours Streamed: 450</li>
        <li>📅 Joined: Jan 2024</li>
      </ul>
    </div>
  );
}
