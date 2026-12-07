//Importing Part
const express = require('express');
const tasksRouter = require('./routes/tasks')
const cors = require('cors')


const app = express();
const PORT = 3000;

// Middleware (runs on every request, in this order)
//1.log every rquest

app.use((req, res, next) =>{
    console.log(`${new Date().toLocaleTimeString()} ${req.method} ${req.url}` )
    next();
});
//2.Allow web pages served by Live Server to call this API
app.use(cors({ origin: ['http://127.0.0.1:5500', 'http://localhost:5500'] }));

//3.Read JSON request bodies into req.body
app.use(express.json());

// routes, Routes is for define what happend when the use visit to that URL like http://localhost:3000/api/hello:name
app.get('/',(req, res) =>{
    res.send('Task API is running. Try Get /api/tasks (Homepage)')
})

app.use('/api/tasks', tasksRouter)

//  404 for unknown routes 
app.use((req, res) => {
    res.status(404).json({ error: `Cannot ${req.method} ${req.url}` });
});
//Error handler (must have 4 parameters) 
app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Request body is not valid JSON.' });
    }
    console.error(err);
    res.status(500).json({ error: 'Something went wrong on the server.' });
});
app.listen(PORT, (error) => {
    if (error) {
        console.error(`Could not start the server: ${error.message}`);
        return;
    }
    console.log(`Tasks API running at http://localhost:${PORT}`);
});
