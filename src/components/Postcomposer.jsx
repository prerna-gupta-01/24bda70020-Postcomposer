import { useState, useEffect } from "react";
import "../App.css";

function Postcomposer() {
  const [post, setPost] = useState("");
  const [drafts, setDrafts] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const [platforms, setPlatforms] = useState({
    twitter: false,
    instagram: false,
    facebook: false,
    linkedin: false,
  });

  const [image, setImage] = useState(null);

  const limits = {
    twitter: 280,
    instagram: 2200,
    facebook: 63206,
    linkedin: 3000,
  };

  useEffect(() => {
    const savedDrafts =
      JSON.parse(localStorage.getItem("drafts")) || [];
    setDrafts(savedDrafts);
  }, []);

  useEffect(() => {
    localStorage.setItem("drafts", JSON.stringify(drafts));
  }, [drafts]);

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

  const saveDraft = () => {
    if (post.trim() === "") {
      alert("Please write something.");
      return;
    }

    if (editIndex !== null) {
      const updated = [...drafts];
      updated[editIndex] = post;
      setDrafts(updated);
      setEditIndex(null);
    } else {
      setDrafts([...drafts, post]);
    }

    setPost("");
  };

  const editDraft = (index) => {
    setPost(drafts[index]);
    setEditIndex(index);
  };

  const deleteDraft = (index) => {
    const updated = drafts.filter((_, i) => i !== index);
    setDrafts(updated);
  };

  const publishPost = () => {
    if (post.length > limit) {
      alert("Character limit exceeded.");
      return;
    }

    if (post.trim() === "") {
      alert("Write a post first.");
      return;
    }

    alert("🎉 Post Published Successfully!");

    setPost("");
  };

  const validation = () => {
    if (post.length > limit)
      return "❌ Character limit exceeded.";

    if (limit - post.length <= 20)
      return `⚠ Only ${limit - post.length} characters remaining`;

    return "✅ Ready to Publish";
  };

  return (
    <div className="container">

      <h1>✨ Post Composer</h1>

      <p className="subtitle">
        Share your thoughts with the world.
      </p>

      <textarea
        placeholder="Write your post here..."
        value={post}
        onChange={(e) => setPost(e.target.value)}
      ></textarea>

      <div className="counter">

        {post.length} / {limit} Characters

      </div>

      <div className="platforms">

        <label>

          <input
            type="checkbox"
            checked={platforms.twitter}
            onChange={() => handlePlatform("twitter")}
          />

          🐦 Twitter

        </label>

        <label>

          <input
            type="checkbox"
            checked={platforms.instagram}
            onChange={() => handlePlatform("instagram")}
          />

          📷 Instagram

        </label>

        <label>

          <input
            type="checkbox"
            checked={platforms.facebook}
            onChange={() => handlePlatform("facebook")}
          />

          👍 Facebook

        </label>

        <label>

          <input
            type="checkbox"
            checked={platforms.linkedin}
            onChange={() => handlePlatform("linkedin")}
          />

          💼 LinkedIn

        </label>

      </div>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
      />

      {image && (
        <p className="image-name">
          📷 {image.name}
        </p>
      )}

      <div className="message">
        {validation()}
      </div>

      <div className="buttons">

        <button onClick={saveDraft}>
          💾 {editIndex !== null ? "Update Draft" : "Save Draft"}
        </button>

        <button
          onClick={publishPost}
          disabled={post.length > limit}
        >
          🚀 Publish
        </button>

      </div>

      <div className="drafts">

        <h2>📄 Saved Drafts</h2>
                {drafts.length === 0 ? (
          <p className="empty">No drafts saved yet.</p>
        ) : (
          drafts.map((draft, index) => (
            <div className="draft-card" key={index}>

              <p>{draft}</p>

              <div className="draft-btns">

                <button
                  className="edit-btn"
                  onClick={() => editDraft(index)}
                >
                  ✏ Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteDraft(index)}
                >
                  🗑 Delete
                </button>

              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Postcomposer;