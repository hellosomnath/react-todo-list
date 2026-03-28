import React, { useState } from 'react'

export default function AddTodo({ addTodo }) {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");

    const submit = (e) => {
        e.preventDefault();
        if (title == "" || desc == "") {
            alert('Title and Description fields area mandatory')
        } else {
            addTodo(title, desc);
            setTitle("");
            setDesc("");
        }
    }

    return (
        <div className="container my-3">
            <div className="collapse" id="collapseExample">
                <div className="card card-body">
                    <h1 className="text-center">Create</h1><hr />
                    <form onSubmit={submit}>
                        <div className="form-group mb-2">
                            <label>Title<em className="text-danger">*</em></label>
                            <input type="text" name="title" className="form-control" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
                        </div>
                        <div className="form-group mb-2">
                            <label>Description<em className="text-danger">*</em></label>
                            <input type="text" name="desc" className="form-control" placeholder="Description" value={desc} onChange={(e) => setDesc(e.target.value)} />
                        </div>
                        <button type="submit" className="btn btn-success btn-sm">Submit</button>
                    </form>
                </div>
            </div>
        </div >
    )
}
