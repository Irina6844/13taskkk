import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Layout from "./components/Layout/Layout";
import Todos from "./components/Todos/Todos";
import Home from "./components/Home/Home";
import Posts from "./components/Posts/Posts";
import SingleTodo from "./components/Todos/Todo/SingleTodo";
import SinglePost from "./components/Posts/Post/SinglePost";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />} >
          <Route index element={<Home />} />
          <Route path="/todos" element={<Todos />} />
          <Route path="/todos/:id" element={<SingleTodo/>}/>
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/:id" element={<SinglePost />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
