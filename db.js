// call DatabaseSync from node:sqlite that a node.js's built-in Sqllite
const {DatabaseSync} = require('node:sqlite')
//path is a built-in Node.js module that helps you work with file and folder paths.
const path = require('node:path')

// Open (or create) the database file  to this file
// _dirname = task-api folder or directory so we use the path.join for combined like this (task-api/tasks.db)
// This db is tell the sqllite to open the sql file. 
// we open it for acces for write or read data in that tasks.db
const db = new DatabaseSync(path.join(__dirname, 'tasks.db'))

// Create the table the first time the app runs
db.exec(`
    CREATE TABLE IF NOT EXISTS tasks(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        text TEXT NOT NULL, 
        completed INTEGER NOT NULL DEFAULT 0,
        create_at TEXT CURRENT_TIMESTAMP
    )
`)

// Add sample task if the table is empty
const {count} = db.prepare('SELECT COUNT(*) AS count FROM tasks').get();

if(count === 0){
    const insert = db.prepare('INSERT INTO tasks(text, completed) VALUES (?, ?)');
    insert.run('build the portforlio page', 1);
    insert.run('play gta6',0);
    insert.run('reading book', 0);
    console.log('Database created with 3 sample tasks')
}

module.exports = db;

