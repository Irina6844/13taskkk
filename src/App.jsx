import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import {Layout, Todos, Home, Posts, SingleTodo, SinglePost} from "./components";

import "./App.css";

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
