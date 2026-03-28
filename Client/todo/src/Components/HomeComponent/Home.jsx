import React, { useState } from 'react'
import './Home.scss';
import axios from 'axios';

const Home = () => {

  const [filterTabIndex, setFilterTabIndex] = useState(1);
  const [task, setTask] = useState(null);

  const handleFilterTab = (index) => {
    setFilterTabIndex(index);
  }

  const handleAddTask = (e) => {
    e.preventDefault();
    axios.post('http://localhost:5000/new-task', {task});

    // if (task.trim() !== ""){
    //   e.preventDefault();
    //   setTask("");
    //   console.log(task);
    // } else {
    //   console.log("task vazia");
    // }

  }

  return (
    <div className='todo'>
        <div className="todo_header">
            <h2>To Do List</h2>
        </div>
        <div className="todo_input">
            <input value={task} onChange={e => setTask(e.target.value)} type='text' placeholder="Insira o título da nova tarefa"></input>
            <button onClick={handleAddTask}>Adicionar</button>
        </div>
        <div className="todo_list-filter">
          <button className={filterTabIndex === 1 ? "active" : ""} onClick={() => handleFilterTab(1)}>All</button>
          <button className={filterTabIndex === 2 ? "active" : ""} onClick={() => handleFilterTab(2)}>Done</button>
          <button className={filterTabIndex === 3 ? "active" : ""} onClick={() => handleFilterTab(3)}>Incompleted</button>
        </div>
        <div className="todo_list">
          lista vazia
        </div>
    </div>
  )
}

export default Home
