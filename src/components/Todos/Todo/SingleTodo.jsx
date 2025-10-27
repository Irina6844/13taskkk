import React, { useState,useEffect } from 'react'
import { useParams } from 'react-router-dom';
import "./Todo.css"
import "./SingleTodo.css"

const SingleTodo = () => {
  const [singleTodo, setSingleTodo] = useState(null)

  const { id } = useParams();

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then((response) => response.json())
      .then((json) => setSingleTodo(json));
  }, [id]);

console.log(singleTodo);

  return (
   
        <div className="todo bbb">
          <p className="todoId">{singleTodo?.id}</p>
          <h2 className="todoTitle">{singleTodo?.title}</h2>
          <p >
        {singleTodo?.completed ? "Completed ✅" : "Pending..."}
      </p>
        </div>
    
  )
}

export default SingleTodo
