import React, { useState, useEffect } from "react";
import Post from "./Post/Post";
import { NavLink } from "react-router-dom";

import "./Posts.css";

const Posts = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((res) => setPosts(res));
  }, []);

  return (
    <section>
      <div className="container">
        <div className="posts">
          {
          posts.map((postItem) => (
            <NavLink key={postItem.id} to={`/posts/${postItem.id}`}>
              <Post post={postItem} />
            </NavLink>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Posts;

