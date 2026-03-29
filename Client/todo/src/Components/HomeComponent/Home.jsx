import React, { useEffect, useState } from "react";
import "./Home.scss";
import axios from "axios";
import Task from "../Task/Task";
import NewTaskModal from "../NewTaskModal/NewTaskModal";
import PlusIcon from "../../assets/Images/plus-solid.svg";

const Home = () => {
  const [filterTabIndex, setFilterTabIndex] = useState(1);
  const [tasks, setTasks] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  const handleFilterTab = (index) => {
    setFilterTabIndex(index);
  };

  const fetchTasks = () => {
    axios
      .get(`http://localhost:3000/tasks`)
      .then((response) => {
        setTasks(response.data);
      })
      .catch((err) => console.error(err));
  };

  const handleAddTask = async (data) => {
    try {
      await axios.post(`http://localhost:3000/new-task`, {
        name: data.name,
        description: data.description,
      });
      console.log("Tarefa enviada!");
      fetchTasks();
    } catch (err) {
      console.error("Erro:", err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error("Erro ao excluir:", err);
    }
  };

  const handleCompleteTask = async (id) => {
    try {
      await axios.patch(`${API_URL}/tasks/${id}`, { completed: true });
      fetchTasks();
    } catch (err) {
      console.error("Erro ao concluir:", err);
    }
  };

  const handleEditTask = (task) => {
    console.log("Editar tarefa:", task);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filterTabIndex === 2) return task.completed;
    if (filterTabIndex === 3) return !task.completed;
    return true;
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="todo">
      <div className="todo_header">
        <h2>To Do List</h2>
      </div>
      <div className="todo_input">
        <button onClick={() => setOpenModal(true)}><img src={PlusIcon} className="icon" alt="Adicionar" /></button>
      </div>
      <div className="todo_list-filter">
        <button
          className={filterTabIndex === 1 ? "active" : ""}
          onClick={() => handleFilterTab(1)}
        >
          All
        </button>
        <button
          className={filterTabIndex === 2 ? "active" : ""}
          onClick={() => handleFilterTab(2)}
        >
          Done
        </button>
        <button
          className={filterTabIndex === 3 ? "active" : ""}
          onClick={() => handleFilterTab(3)}
        >
          Incompleted
        </button>
      </div>
      <div className="todo_list">
        {filteredTasks.map((task) => (
          <Task
            key={task.id}
            title={task.task_title}
            description={task.task_description}
            date={task.task_createdAt}
            onDelete={() => handleDeleteTask(task.id)}
            onComplete={() => handleCompleteTask(task.id)}
            onEdit={() => handleEditTask(task)}
          />
        ))}
      </div>

      <NewTaskModal
        open={openModal}
        handleClose={() => setOpenModal(false)}
        onSubmit={handleAddTask}
      />
    </div>
  );
};

export default Home;
