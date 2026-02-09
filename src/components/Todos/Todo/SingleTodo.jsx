import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom';
import "./Todo.css"


const SingleTodo = () => {
  const [singleTodo, setSingleTodo] = useState(null)

  const { id } = useParams();

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then((response) => response.json())
      .then((res) => setSingleTodo(res));
  }, [id]);

if (!singleTodo) return <h2>Loading...</h2>;

  return (

    <div className="todo">
      <p className="todoId">{singleTodo?.id}</p>
      <h2 className="todoTitle">{singleTodo?.title}</h2>
      <p >
        {singleTodo?.completed ? "Completed ✅" : "Not Completed..."}
      </p>
    </div>

  )
}

export default SingleTodo
