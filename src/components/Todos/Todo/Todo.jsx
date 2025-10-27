import React from 'react'
import "./Todo.css"


const Todo = ({todo}) => {
  return (
    <section>
      <div className="container">
        <div className="todo">
          
          <p className="todoId">{todo.id}</p>
          <h2 className="todoTitle">{todo.title}</h2>
          
        </div>
      </div>
    </section>
  )
}

export default Todo
