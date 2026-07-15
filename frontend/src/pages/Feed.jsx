import React, { useState, useEffect } from "react";
import axios from "axios";

const Feed = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("https://mern-social-feed.onrender.com/posts")
      .then((res) => {
        setPosts(res.data.posts);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <section className="feed-section">
      <header className="feed-header">
        <h1>PostFeed</h1>

        <a href="/create-post">
          <button>Create Post</button>
        </a>
      </header>

      <div className="feed-container">
        {posts.length > 0 ? (
          posts.map((post) => (
            <div key={post._id} className="post-card">

              <img 
                src={post.image} 
                alt={post.caption} 
              />

              <div className="post-content">
                <p>{post.caption}</p>
              </div>

            </div>
          ))
        ) : (
          <h2>No Posts Available</h2>
        )}
      </div>
    </section>
  );
};

export default Feed;