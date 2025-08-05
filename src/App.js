import React from "react";
import "./App.css";
import YouTubeViewer from "./components/YouTubeViewer";
import Navbar from "./components/Navbar";
import MusicPlayer from "./components/MusicPlayer";
import StreamPanel from "./components/StreamPanel";
import Profile from "./components/Profile";

function App() {
  const [page, setPage] = React.useState("music");

  return (
    <div className="App">
      <Navbar setPage={setPage} />
      <main>
        {page === "music" && <MusicPlayer />}
        {page === "stream" && <StreamPanel />}
        {page === "profile" && <Profile />}
        {page === "youtube" && <YouTubeViewer />}
      </main>
    </div>
  );
}

export default App;
