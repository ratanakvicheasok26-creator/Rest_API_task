const {DatabaseSync} = require('node:sqlite');

const db = new DatabaseSync(':memory:'); // a temporary database that lives only in memory

db.exec(`
    CREATE TABLE students(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        year INTEGER NOT NULL,
        cgpa REAL

    )
`);

const insert = db.prepare('INSERT INTO students (name, year, cgpa) VALUES(?,?,?)');
insert.run('Priya', 2, 8.7)
insert.run('Arjun',2, 7.9)
insert.run('Meena', 3, 9.1)

console.log('All : ', db.prepare('SELECT * FROM students').all())
console.log('Year2 :', db.prepare('SELECT name, cgpa, year FROM students WHERE year = ?').all(2))
console.log('One: ',db.prepare('SELECT * FROM students WHERE id = ?').get(3))
console.log('Missing', db.prepare('SELECT * FROM students WHERE id = ?').get(99))

const update = db.prepare('UPDATE students SET cgpa = ? WHERE id = ?').run(8.2,2)
console.log('Update changed rows:', update.changes)

const del = db.prepare('DELETE FROM students WHERE id = ?').run(1)
console.log('Delete changed rows', del.changes)

console.log('Count:', db.prepare('SELECT COUNT(*) AS count FROM students').get());
console.log('Sorted:', db.prepare('SELECT name, cgpa FROM students ORDER BY cgpa DESC').all())

