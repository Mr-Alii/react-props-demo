import React, { useState } from "react";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [profiles, setProfiles] = useState([
    { id: 1, name: "Ali", bio: "Frontend Developer", avatar: "https://i.pravatar.cc/150?img=1", isFollowed: false },
    { id: 2, name: "Sara", bio: "UI/UX Designer", avatar: "https://i.pravatar.cc/150?img=2", isFollowed: false },
    { id: 3, name: "John", bio: "Full Stack Dev", avatar: "https://i.pravatar.cc/150?img=3", isFollowed: true },
    { id: 4, name: "shn", bio: "Full Stack Dev", avatar: "https://i.pravatar.cc/150?img=4", isFollowed: true },
  ]);

  //  use functional update to avoid stale state
  const toggleFollow = (id) => {
    setProfiles((prevProfiles) =>
      prevProfiles.map((profile) =>
        profile.id === id
          ? { ...profile, isFollowed: !profile.isFollowed }
          : profile
      )
    );
  };

  const filteredProfiles = profiles.filter((profile) =>
    profile.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header>
        <h1>Interactive User Cards</h1>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <input
        type="text"
        placeholder="Search users..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-bar"
      />

      <div className="card-container">
        {filteredProfiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            {...profile}
            onFollowToggle={() => toggleFollow(profile.id)}
          />
        ))}
      </div>
    </div>
  );
}
