
import React, { useState } from "react";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import Todo from "./Todo/Todo";
import "./Todos.css"

const Todos = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((response) => response.json())
      .then((json) => setTodos(json));
  }, []);

  return (
    <section>
      <div className="container">
        <div className="todos">
          {todos.map((todoItem) => (
            <NavLink key={todoItem.id} to={`/todos/${todoItem.id}`}>
              <Todo todo={todoItem}/>
               </NavLink>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Todos;
