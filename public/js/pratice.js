const tasks = [
    {
        id : 1,
        text : 'Play Game',
        completed : false

    },
    {
        id : 2,
        text : 'Studey Next.js',
        completed : false
    },
    {
        id : 3,
        text : 'Take a Shower at 6am',
        completed : true
    },
    {
        id : 4,
        text : 'Watch movie',
        completed : true
    },
    {
        id : 5,
        text : 'go to school at 8am',
        completed : true
    },

];

console.log(tasks[3].completed)
console.log(tasks[3].text)
console.log(tasks)

const isDone = tasks.forEach(
    (task)=> { 
        if (task.completed === false){
            console.log(`[ ] ${task.text}`)
        }
        else{
            console.log(`[x] ${task.text}`)
        }
    
});
//Write a function countRemaining(tasks) that returns how many are not completed.

function countRemaining(tasks){
    return tasks.filter(
        (task) => task.completed === false).length
}

console.log(countRemaining(tasks))

// Write a function removeTask(tasks, id) that returns a new array without that task (hint:filter).

function removeTask(tasks, id){
    return tasks.filter(
        (task) => task.id !== id
    )

}

console.log(removeTask(tasks, 3))

