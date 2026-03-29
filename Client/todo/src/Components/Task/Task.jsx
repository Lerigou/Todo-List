import React from "react";
import "./Task.scss";
import EditIcon from "../../assets/Images/edit-pencil.svg";
import TrashIcon from "../../assets/Images/trash.svg";
import CompleteIcon from "../../assets/Images/done.svg";

function Task({ title, description, date, onDelete, onEdit, onComplete }) {
  const formattedDate = date
    ? new Date(date).toLocaleDateString("pt-BR")
    : "";

  return (
    <div className="task_container">
      <div className="task_header">
        <div className="task_title">
          <h3>{title}</h3>
        </div>
        <div className="task_description">
          <p>{description}</p>
        </div>
      </div>
      <div className="task_details">
        <div className="task_date">
          <p>{formattedDate}</p>
        </div>
        <div className="task_actions">
          <button onClick={onEdit}>
            <img src={EditIcon} className="icon" alt="Editar" />
          </button>
          <button onClick={onComplete}><img src={CompleteIcon} className="icon" alt="Concluir" /></button>
          <button onClick={onDelete}><img src={TrashIcon} className="icon" alt="Deletar" /></button>
        </div>
      </div>
    </div>
  );
}

export default Task;
