import React from "react";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Post.css";

const SinglePost = () => {
  const [postt, setPostt] = useState(null);

  const { id } = useParams();

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((response) => response.json())
      .then((json) => setPostt(json));
  }, [id]);

  return (
    <div className="post singlePost">
      <p className="postId">{postt?.id}</p>
      <h2 className="postTitle">{postt?.title}</h2>
      <p className="postBody">{postt?.body}</p>
    </div>
  );
};

export default SinglePost;
