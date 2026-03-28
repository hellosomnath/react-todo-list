import Header from './MyComponents/Header';
import Todos from './MyComponents/Todos';
import Footer from './MyComponents/Footer';
import AddTodo from './MyComponents/AddTodo';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import About from './MyComponents/About';

function App() {
  let initTodo;

  if (localStorage.getItem('todos') === null) {
    initTodo = [];
  } else {
    initTodo = JSON.parse(localStorage.getItem('todos'));
  }

  const addTodo = (title, desc) => {
    let myTodo = {
      title: title,
      desc: desc,
      sno: todos.length + 1
    }

    setTodos([...todos, myTodo]);
  }

  const onDelete = (todo) => {
    setTodos(todos.filter((e) => {
      return e !== todo
    }));

    localStorage.setItem('todos', JSON.stringify(todos));
  }

  const [todos, setTodos] = useState(initTodo);
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos]);

  return (
    <>
      <Router>
        <Header title="Todos List" />
        <Routes>
          <Route path="/" element={
            <>
              <AddTodo addTodo={addTodo} />
              <Todos todos={todos} onDelete={onDelete} />
            </>

          }></Route>
          <Route path="/about" element={<About />} />
        </Routes>

        <Footer />
      </Router>
    </>
  )
}

export default App