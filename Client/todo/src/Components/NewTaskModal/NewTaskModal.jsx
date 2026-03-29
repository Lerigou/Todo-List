import { Box, Button, Modal, TextField, Typography } from "@mui/material";
import React, { useState } from "react";

function NewTaskModal({ open, handleClose, onSubmit }) {
  const [task_title, setTaskName] = useState("");
  const [task_description, setTaskDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!task_title.trim()) return;

    onSubmit({
      name: task_title,
      description: task_description,
    });

    setTaskName("");
    setTaskDescription("");
    handleClose();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box component="form" onSubmit={handleSubmit}>
        <Typography variant="h6">Nova tarefa</Typography>

        <TextField
          label="Nome da tarefa"
          value={task_title}
          onChange={(e) => setTaskName(e.target.value)}
          fullWidth
          required
        />

        <TextField
          label="Descrição da tarefa"
          value={task_description}
          onChange={(e) => setTaskDescription(e.target.value)}
          multiline
          rows={3}
          fullWidth
        />

        <Button type="submit" variant="contained">
          Enviar tarefa
        </Button>
      </Box>
    </Modal>
  );
}

export default NewTaskModal;
