import React from "react";
import "./Post.css";

const Post = ({ post }) => {
 
  return (
    <section>
      <div className="container">
        
        <div className="post">
          <p className="postId">{post.id}</p>
          <h2 className="postTitle">{post.title}</h2>
          <p className="postBody">{post.body}</p>
       
        </div>
      </div>
    </section>
  );
};

export default Post;
