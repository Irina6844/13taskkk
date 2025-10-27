import React, { useState } from "react";
import { useEffect } from "react";
import Post from "./Post/Post";
import "./Posts.css";
import { NavLink } from "react-router-dom";

const Posts = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((json) => setPosts(json));
  }, []);

  return (
    <section>
      <div className="container">
        <div className="posts">
          {posts.map((postItem) => {
            return (
              <NavLink key={postItem.id} to={`/posts/${postItem.id}`}>
                <Post post={postItem} />
              </NavLink>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Posts;
