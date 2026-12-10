// call DatabaseSync from node:sqlite that a node.js's built-in Sqllite
const {DatabaseSync} = require('node:sqlite')
//path is a built-in Node.js module that helps you work with file and folder paths.
const path = require('node:path')

// Open (or create) the database file  to this file
// _dirname = task-api folder or directory so we use the path.join for combined like this (task-api/tasks.db)
// This db is tell the sqllite to open the sql file. 
// we open it for acces for write or read data in that tasks.db
const db = new DatabaseSync(path.join(__dirname, 'tasks.db'))

// Make SQLite enforce the FORIEGN KEY rule below
db.exec('PRAGMA foreign_keys = ON')
// Create the table the first time the app runs
db.exec(`
    CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE COLLATE NOCASE,
        password_hash TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS tasks(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        text TEXT NOT NULL, 
        completed INTEGER NOT NULL DEFAULT 0,
        create_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    
`)

// A tasks.db left over from Exercise 4 has a tasks table without user_id.
// CREATE TABLE IF NOT EXISTS does not change an existing table, so check for it.
const tasksColumn = db.prepare('PRAGMA table_info(tasks)').all().map((column) => column.name)
if(!tasksColumn.includes('user_id')){
    console.error('tasks.db is from Exercise 4 (no user_id column). Stop the server, delete tasks.db, then start again')
    process.exit(1)
}

module.exports = db;

