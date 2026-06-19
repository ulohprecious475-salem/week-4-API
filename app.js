require('dotenv').config();
const express = require( 'express' );
const cors = require('cors');
const logrequest = require('./middlewares/loggers.js');
const patchvalidator = require('./middlewares/patchvalidator.js');
const postvalidator = require('./middlewares/postvalidator.js')
const errorhandler = require('./middlewares/errorHandler.js');
const winston = require('winston'),
        expressWinston = require('express-winston');
const app = express();

//body parsing middleware
app.use( express.json() );
app.use(logrequest);


const corsOptions = {
  origin: 'http://example.com'
};
app.use(cors(corsOptions));

let todos = [
      { id: 1, task: 'Learn Node.js', completed: false},
      { id: 2, task: 'Build CRUD API', completed: false},
      { id: 3, task: 'Test API', completed: true}
];

app.get('/todos', (req, res, next) => {
    res.status(200).json(todos); // send array as JSON
});

app.get('/todos/active', (req, res, next) => {
   try {
     const activeTodos = todos.filter(t => !t.completed && t.completed === false);
    res.status(200).json(activeTodos);
   } catch (error) {
        next(error);
    }
});

app.get('/todos/:id', (req, res, next) => {
   try {
    if (isNaN(req.params.id)) {
        throw new Error('Invalid ID');
    }
     const todo = todos.find(t => t.id === parseInt(req.params.id));
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.status(200).json(todo);
   } catch (error) {
        next(error);
    }
});

app.post('/todos', postvalidator, (req, res, next) => {

    try {
          const {task} = req.body;

         if (!task || task.length <= 2) {
        return res.status(400).json({ message: 'please provide the task' });
    } 

        const newTodo = { id: todos.length + 1, ...req.body}; // Auto-ID
    todos.push(newTodo);
    res.status(201).json(newTodo); // Echo back
} catch (error) {
        next(error);
    }
});


// PATCH UPDATE -- Partial
app.patch('/todos/:id', patchvalidator, (req, res, next) => {
   try {
     const todo = todos.find(t => t.id === parseInt(req.params.id));
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    Object.assign(todo, req.body); // Merge: e.g., {completed: true}
    res.status(200).json(todo);
   } catch (error) {
        next(error);
    }
});

// DELETE Remove
app.delete('/todos/:id', (req, res, next) => {
   try {
     const id = parseInt(req.params.id);
    const initiallength = todos.length;
    todos = todos.filter((t) => t.id !== id); // Array.filter() - non-destructive
    if (todos.length === initiallength)
        return res.status(404).json({ error: 'Not found' });
    res.status(204).send(); // Silent success
   } catch (error) {
        next(error);
    }
});

app.use(errorhandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});

