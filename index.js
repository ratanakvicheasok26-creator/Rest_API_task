const express = require('express');
const db = require('./db')

const app = express();
const PORT = 3000;

// Middleware 
app.use((req, res, next) =>{
    console.log(`${new Date().toLocaleString()} ${req.method} ${req.url}` )
    next()

})
app.use(express.json())

// Data(in memory for now)
// let tasks = [
//     {id:1, text:'Build the todo-app', completed: false},
//     {id:2, text: 'Play video game', completed : false},
//     {id:3, text: 'Reading Book', completed : true}
// ]

// let nextID = 4;

// Helplers
// For validate whether that id is integer, if not return null.
function parseID(value){
    const id = Number(value)
    return Number.isInteger(id) && id > 0 ?  id : null;

}
// For validate whether user add text, if add without they add with string or type '' and more than 200, 
// it error. if not it return null it mean that fine. 
function validateText(text){
    if(typeof text !== 'string' || text.trim() === ''){
        return 'Task text is require, Please write the text'
    }
    if(text.trim().length > 200){
        return 'Task text must 200 or fewer'
    }
    return null;
}
//Convert the database row into the JSON shape the frontend expect.
function toTask(row){
    return {
        id : row.id,
        text : row.text,
        completed : row.completed === 1,
        createdAt : row.created_at
    }

}
function findTask(id){
    return db.prepare('SELECT * FROM tasks WHERE id = ?').get(id)

}


// routes, Routes is for define what happend when the use visit to that URL like http://localhost:3000/api/hello:name
app.get('/',(req, res) =>{
    res.send('Task API is running. Try Get /api/tasks (Homepage)')
})

app.get('/api/tasks', (req,res) =>{
    const row = db.prepare('SELECT * FROM tasks ORDER BY id').all()
    res.json(row.map(toTask))
})

// READ one task 
app.get('/api/tasks/:id', (req,res) =>{
    const id = parseID(req.params.id)

    if(id === null){
        return res.status(400).json({error : 'Task id must be interger.'})
    }

    const row =  findTask(id)
    if(!row){
        return res.status(404).json({error : `Task ${id} is not found`})
    }
    res.json(toTask(row))
})

// CREATE: POST /api/tasks body: { "text": "..." }
app.post('/api/tasks', (req, res) =>{
    const text = req.body?.text
    const error = validateText(text)
    if(error){
        return res.status(400).json({error})
    }
    const result = db.prepare('INSERT INTO tasks (text) VALUES (?)').run((text.trim()))
    const row = findTask(result.lastInsertRowid)


    res.status(201).json((toTask(row)))
})
// Update
app.patch('/api/tasks/:id',(req, res) =>{
    const id = parseID(req.params.id);
    if(id === null){
        return res.status(404).json({error : 'Taks id must interger'})
    };
    const row = findTask(id)
    if(!row){
        return res.status(404).json({error : `Task ${id} is not found`})
    };

    const {text, completed} = req.body ?? {};
    if(text === undefined && completed === undefined){
        return res.status(400).json({error : 'define text and completed to update'})
    };
    if(text !== undefined){
        const error = validate(text)
        if(error){
            return res.status(400).json(error)
        }

    }
    if(completed !== undefined && typeof completed !== 'boolean'){
        return res.status(400).json({error : `Complete must true or false`})
    }
    // Keep the old value for anything that wasn't sent
    const newText = text !== undefined ? text.trim() : row.text;
    const newComplete = completed !== undefined ? (completed ? 1 : 0) : row.completed;

    db.prepare('UPDATE tasks SET text = ?, completed = ? WHERE id = ? ').run(newText, newComplete, id)
    res.json(toTask(findTask(id)))
    
})

// Delete
app.delete('/api/tasks/:id',(req, res) => {
    const id = parseID(req.params.id)
    if(id === null){
        return req.status(400).json({error : 'Your Id not valid'})
    }
    const result = db.prepare('DELELTE FROM tasks WHERE id = ?').run(id)
    const row = findTask(id)
    if(!result){
        return res.status(404).json({error :`Task ${id} not found`})
        
    }
    
    res.status(204).send()
    res.json(`deleted ${row}`)
    
})

// 404 for Unknown routes, This part is check if the user send the request with route that don't have at above, 
// It will appear error as the json.
app.use((req, res) =>{
    res.status(404).json({error: `Cannot ${req.method} ${req.url}`})
})

// app.use((err,req,res,next) =>{
//     if (err.type === 'entity.parse.failed'){
//         res.status(400).json({error : 'Request body is not valid json'})
//     }
//     console.error(err) 
//     res.status(400).json({error: 'Something went wrong on the server'})
// })

app.listen(PORT, (error) =>{
    if(error){
        console.log(`Could not start server ${error.message}`)
        return;
    }
    console.log(`Tasks API is running at http://localhost:${PORT}/`)
})

