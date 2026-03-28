import React from 'react'
import TodoItem from './TodoItem'

const Todos = (props) => {
    return (
        <div className="container">
            <h2 className="text-center my-3">Todos List</h2> <hr />
            <button className="btn btn-primary btn-sm" type="button" data-bs-toggle="collapse" data-bs-target="#collapseExample" aria-expanded="false" aria-controls="collapseExample">
                Add Todo
            </button>
            {props.todos.length === 0 ? (<h4 className="text-center">No todos to display</h4>) :

                props.todos.map((todo) => {
                    return (<TodoItem todo={todo} onDelete={props.onDelete} key={todo.sno} />)
                })

            }
        </div>
    )
}

export default Todos
