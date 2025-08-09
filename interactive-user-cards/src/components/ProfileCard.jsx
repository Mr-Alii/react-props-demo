import React from "react";

export default function ProfileCard({ name, bio, avatar, isFollowed, onFollowToggle }) {
  return (
    <div className="card">
      <img src={avatar} alt={name} />
      <h2>{name}</h2>
      <p>{bio}</p>
      <button onClick={onFollowToggle}>
        {isFollowed ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}
