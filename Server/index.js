const express = require("express");
const cors = require("cors");
const app = express();
const mysql = require("mysql2");

app.use(express.json());
app.use(cors());

const database = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "todolist",
});

database.connect((err) => {
  if (!err) {
    console.log("Conexão com o banco de dados bem sucedida");
  } else {
    console.log("Erro ao conectar ao banco de dados");
    console.log(err);
  }
});

app.listen(3000, () => {
  console.log("server started");
});

app.post("/new-task", (req, res) => {
  console.log(req.body);
  const query = "insert into task (task_title, task_description, task_createdAt) values (?, ?, ?)";
  database.query(query, [req.body.name, req.body.description, new Date()], (err, result) => {
    if (!err) {
      console.log("Tarefa adicionada com sucesso!");
    } else {
      console.log("Erro ao adicionar tarefa!");
      console.log(err);
    }
  });
});

app.get('/tasks', (req, res) => {
  const query = 'select * from task';
  database.query(query, (err, result) => {
    if (!err) {
      console.log("Lista de tarefas retornada!");
      console.log(result);
      return res.json(result);
    } else {
      console.log("Erro ao retornar a lista de tarefas!");
      console.log(err);
    }
  })
})
