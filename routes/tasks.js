const express = require('express')
const db = require('../db')

const router = express.Router();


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
        return 'Task text must 200 or fewer';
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

// Routes
router.get('/', (req, res) => {
    const {completed} = req.query;
    let rows;
    if(completed === undefined){
        rows = db.prepare('SELECT * FROM tasks ORDER BY id').all()
    }
    else if(completed === 'true' || completed === 'false'){
        rows = db.prepare('SELECT * FROM tasks WHERE completed = ? ORDER BY id').all(completed === 'true' ? 1 : 0)
    }  
    else{
        return res.status(400).json({error : 'completed must be true or false'})
    }
    res.json(rows.map(toTask))
})


//Read One : GET /api/tasks/:id
router.get('/:id',(req, res) =>{
    const id = parseID(req.params.id)
    if(id === null){
        return res.status(400).json({error : `Task id must be integer`})
    }
    const row = findTask(id)
    if(!row){
        return res.status(404).json({error : `Task ${id} not found`})
    }
    res.json(toTask(row))
})

//Create : Post /api/tasks body {text : ''}
router.post('/', (req, res) =>{
    const text = req.body?.text;
    const error = validateText(text);

    if(error){
        return res.status(400).json({error})
    }

    const result  = db.prepare('INSERT INTO tasks (text) VALUES (?)').run(text.trim());
    const row = findTask(result.lastInsertRowid);

    res.status(201).json(toTask(row))

})
// Update : Patch /api/tasks body{text : '', compltete : ''}
router.patch('/:id', (req, res) =>{
    const id = parseID(req.params.id)

    if(id === null){
    return res.status(400).json({error : `Task ${id} not found`})
    }
    const row = findTask(id)
    if (!row) {
        return res.status(404).json({ error: `Task ${id} not found.` });
    }

    const {text, completed} = req.body ?? {};

    if(text === undefined && completed === undefined){
        return res.status(400).json({error : 'define text and complte'})
    }
    if(text !== undefined){
        const error = validateText(text)
        if(error){
           return res.status(400).json({error})
        }
    }
    if(completed !== undefined && typeof completed !== 'boolean'){

        return res.status(400).json({error : 'completed must be boolean'})
    }
    const newText = text !== undefined ? text.trim() : row.text;
    const newCompleted = completed !== undefined ? (completed ? 1 : 0) : row.completed;
    db.prepare('UPDATE tasks SET text = ?, completed = ? WHERE id = ?').run(newText, newCompleted, id)
    res.json(toTask(findTask(id)))


})
router.delete('/:id',(req, res) =>{
    const id = parseID(req.params.id)
    if(id === null) {
        return res.status(400).json({error : `Task ${id} not found`})
    }
    
    const result = db.prepare('DELETE FROM tasks WHERE id = ?').run(id)
    if(result.changes === 0){
        return res.status(400).json({ error: `Task ${id} not found.` });
    }
    res.status(204).send();

})

module.exports = router
 