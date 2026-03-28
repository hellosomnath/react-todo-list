import React from 'react'

const TodoItem = ({ todo, onDelete }) => {
    return (
        <div className="card my-3">
            <div className="card-body">
                <h4 className="card-title">{todo.title}</h4>
                <p className="card-text">{todo.desc}</p>
                <button className="btn btn-danger btn-sm" onClick={() => { onDelete(todo) }}>Delete</button>
            </div>

        </div>
    )
}

export default TodoItem
