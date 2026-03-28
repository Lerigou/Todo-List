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

app.post("/new-task", (req, res) => {
  console.log(req.body);
  const query = "insert into task (task_title, task_created_date) values (?, ?)";
  database.query(query, [req.body.task, new Date()], (err, result) => {
    if (!err) {
      console.log("Tarefa adicionada com sucesso!");
    } else {
      console.log("Erro ao adicionar tarefa!");
      console.log(err);
    }
  });
});

app.listen(5000, () => {
  console.log("server started");
});
