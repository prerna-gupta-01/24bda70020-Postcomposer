import { useState } from "react";
import "../App.css";

function Postcomposer() {
  const [post, setPost] = useState("");
  const [image, setImage] = useState(null);

  const [platforms, setPlatforms] = useState({
    twitter: false,
    instagram: false,
    facebook: false,
    linkedin: false,
  });

  const limits = {
    twitter: 280,
    instagram: 2200,
    facebook: 63206,
    linkedin: 3000,
  };

  const handlePlatform = (platform) => {
    setPlatforms({
      ...platforms,
      [platform]: !platforms[platform],
    });
  };

  const getLimit = () => {
    if (platforms.twitter) return limits.twitter;
    if (platforms.instagram) return limits.instagram;
    if (platforms.facebook) return limits.facebook;
    if (platforms.linkedin) return limits.linkedin;
    return 280;
  };

  const limit = getLimit();

  const getMessage = () => {
    if (
      !platforms.twitter &&
      !platforms.instagram &&
      !platforms.facebook &&
      !platforms.linkedin
    ) {
      return "Select at least one platform.";
    }

    if (post.length > limit) {
      return `❌ Character limit exceeded! Maximum ${limit} characters allowed.`;
    }

    if (limit - post.length <= 20) {
      return `⚠ Only ${limit - post.length} characters remaining.`;
    }

    return "✅ Ready to Publish";
  };

  const publish = () => {
    if (
      !platforms.twitter &&
      !platforms.instagram &&
      !platforms.facebook &&
      !platforms.linkedin
    ) {
      alert("Please select a platform.");
      return;
    }

    if (post.length > limit) {
      alert("Character limit exceeded.");
      return;
    }

    alert("🎉 Post Published Successfully!");
  };

  return (
    <div className="container">
      <h1>✨ Post Composer</h1>
      <p className="subtitle">What's on your mind today?</p>

      <textarea
        placeholder="Write your post here..."
        value={post}
        onChange={(e) => setPost(e.target.value)}
      />

      <p className="counter">
        {post.length} / {limit} Characters
      </p>

      <h3>Select Platforms</h3>

      <div className="platforms">
        <label className="platform">
          <input
            type="checkbox"
            checked={platforms.twitter}
            onChange={() => handlePlatform("twitter")}
          />
          🐦 Twitter
        </label>

        <label className="platform">
          <input
            type="checkbox"
            checked={platforms.instagram}
            onChange={() => handlePlatform("instagram")}
          />
          📸 Instagram
        </label>

        <label className="platform">
          <input
            type="checkbox"
            checked={platforms.facebook}
            onChange={() => handlePlatform("facebook")}
          />
          👍 Facebook
        </label>

        <label className="platform">
          <input
            type="checkbox"
            checked={platforms.linkedin}
            onChange={() => handlePlatform("linkedin")}
          />
          💼 LinkedIn
        </label>
      </div>

      <h3>📷 Upload Image</h3>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
      />

      {image && (
        <p style={{ marginTop: "10px", color: "green" }}>
          Selected: {image.name}
        </p>
      )}

      <div
        style={{
          marginTop: "20px",
          padding: "10px",
          borderRadius: "8px",
          background: "#f4f4f4",
        }}
      >
        <strong>{getMessage()}</strong>
      </div>

      <button
        onClick={publish}
        disabled={post.length > limit}
        style={{
          marginTop: "20px",
          opacity: post.length > limit ? 0.5 : 1,
        }}
      >
        🚀 Publish Post
      </button>
    </div>
  );
}

export default Postcomposer;