const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Datos en memoria (simulando base de datos)
let tasks = [
  { id: 1, title: 'Aprender Angular', description: 'Completar el curso de Angular', completed: false },
  { id: 2, title: 'Crear API Express', description: 'Implementar backend con Express', completed: true },
  { id: 3, title: 'Integrar Dexie DB', description: 'Configurar base de datos local', completed: false }
];

// Routes
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    description: req.body.description,
    completed: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor Express corriendo en http://localhost:${PORT}`);
});