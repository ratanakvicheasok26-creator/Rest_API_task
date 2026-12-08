// const appName = "To-do-List";
// let taskCount = 0;
// taskCount += 1;
// console.log(appName, taskCount)

// //Strings and template literals.

// const names = 'Priya';
// const count = 3;
// console.log(`Hello ${names}, you have ${count} task.`);
// console.log(' Buy Milk '.trim()) // for cut the space that useless
// console.log('Buy Milk'.length) // count the character 

// //Comparation and Condition
// const text = '';

// if (text === ''){
//     console.log('Task the is empty')
// }
// else if(text.length > 100){
//     console.log('Task text is too long')
// }
// else{
//     console.log('task is fine')
// }

// //Object. One task is an object

// const task = {
//     id : 1,
//     text : 'Finish porforlio page',
//     completed : false
// }
 
// console.log(task.text) // read a property 
// task.completed = true //change a property
// console.log(task.completed)

// console.log(task) // read all property
// console.log(task.length) //without array will undefine, it mean no value that define. 

// // Array, So the whole todo-list is an array of object.

// const tasks = [
//     {
//         id : 1,
//         text: 'Finish the porfolio',
//         completed : false
//     },

//     {
//         id : 2,
//         text : 'Finish the Learn javascript lesson',
//         completed: true
//     },

// ];

// console.log(tasks.length)
// console.log(tasks[0].text)
// console.log(tasks[1].text)
// // add new object to a list
// tasks.push(
//     {
//         id : 3,
//         text : 'finish Internship class',
//         completed : false
//     }
// )

// console.log(tasks)
// console.log(tasks.text)

// // Function

// // Function Declaration 

// function greet(names){
//     return `Hello ${names}!`;
// }
// console.log(greet('Melea'))

// // Arrow Function: Short syntax and work the same as traditional fucntion.

// const greeArrow = (namess) => `Hello ${namess}`
// console.log(greeArrow('Thida'))

// // Do something on task
// function taskforEach(input){
//     console.log(input.text)

// }
// taskforEach(task)

// //  filter: a NEW array with only the items that pass a test, Returns an array of objects
// const notDone = tasks.filter(
//     (tasks) => tasks.completed === false
// )

// console.log(notDone)
// // Returns one object that matching with the condition in the array. 
// const taskTwo = tasks.find(
//     (task) => task.id === 2
// );
// console.log(taskTwo)

// console.log(notDone.length, taskTwo.text)

// 1.select elements you need, Connect the js with html
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const errorMessage = document.querySelector('#error-message');
const list = document.querySelector('#todo-list');
const emptyMessage = document.querySelector('#empty-message');
const countText = document.querySelector('#todo-count');
const clearButton = document.querySelector('#clear-completed');
const filterButtons = document.querySelectorAll('.filter-btn');


//2. Experiment in the console.
document.querySelector('h1').textContent = 'Changed by JavaScript!';
document.querySelector('#todo-count').textContent = '5 tasks left';
document.querySelector('#error-message').textContent = 'This is an error';
document.querySelector('#empty-message').classList.add('hidden');
document.querySelector('#empty-message').classList.remove('hidden');
document.querySelector('#todo-input').value = 'Typed by JavaScript';

let todos = loadTodos();

//event listener, when the user click submit it will send to broswer to see it.
form.addEventListener('submit',(events) =>{
    events.preventDefault();
    console.log('Form Submitted! Input says: ', input.value)
});

//Validate the event listener
form.addEventListener('submit', (events)=> {
    
    events.preventDefault();
    const text = input.value.trim();


    if(text === ''){
        errorMessage.textContent= ('Please put your task!');
        return;

    }

    errorMessage.textContent = '';
    addTodo(text);

    input.value = '';
    input.focus();

})

// add an input listener that clears the error message as soon as the user starts typing.
input.addEventListener('input', (events) =>{
    events.preventDefault();
    const text = input.value
    if (text === 'gangster'){
        errorMessage.textContent = 'Dont write that word';
        return;
    }
    errorMessage.textContent = '';
    
   

})
//Select elements
// const form = document.querySelector('#todo-form');
// const input = document.querySelector('#todo-input');
// const errorMessage = document.querySelector('#error-message');
// const list = document.querySelector('#todo-list');
// const emptyMessage = document.querySelector('#empty-message');
// const countText = document.querySelector('#todo-count');
// const clearButton = document.querySelector('#clear-completed');
// const filterButtons = document.querySelectorAll('.filter-btn');


//Function
function addTodo(text){
    const newTodo = {
        id : Date.now(),
        text : text,
        complete : false
    };
    todos.push(newTodo)
    update();
}

//Write render

// function render(){
//     list.innerHTML = ''; // remove all current <li> elements

//     todos.forEach((todo)=> {
//         // create the element
//         const li = document.createElement('li');
//         li.className = 'todo-item';
//         li.dataset.id = todo.id;

//         const checkbox = document.createElement('input');
//         checkbox.className = 'toggle';
//         checkbox.type = 'checkbox';
//         checkbox.checked = todo.complete;
//         checkbox.setAttribute('aria-label', `Mark "${todo.text}" as done`);

//         const span = document.createElement('span');
//         span.className = 'todo-text';
//         span.textContent = todo.text;

//         const deleteButton = document.createElement('button');
//         deleteButton.className = 'delete-btn'
//         deleteButton.type = 'button';
//         deleteButton.textContent = 'Delete';

//         if(todo.complete) {
//             li.classList.add('completed')
//         }

//         // Put the piece together and add them to the page
//         li.append(checkbox, span, deleteButton);
//         list.appendChild(li)
//     })
    
// }

// Start the app
render();
//The solution: event delegation.

list.addEventListener('click', 
    (events) =>{
        console.log('You clicked', events.target);
    }
);

//Write the two state functions.
function toggleTodo(id){
    const todo = todos.find((todo) =>todo.id === id );
    todo.complete = !todo.complete;  //flip to from true false, to false to true. 
    update();

}

function deleteTodo(){
    todos = todos.filter(
        (todo) => (todo.id !== id)
    )
    update();
}

list.addEventListener('click', 
    (events) =>{
        const li = events.target.closest('.todo-item')
        if(!li) return;

        const id = Number(li.dataset.id);

        if (events.target.classList.contains('toggle')){
            toggleTodo(id);
        }
        else if(events.target.classList('delete-btn')){
            deleteTodo(id);

        }
            
    }
);

//Saving tasks with localStorage

localStorage.setItem('name', 'Vichea'); //add data
localStorage.getItem('name'); // read data
localStorage.removeItem('name'); // remove data
localStorage.getItem('name') // read data

// This is the output of localStorage saving:

// localStorage.setItem('name', 'Vichea')
// undefined
// localStorage.getItem('name')
// 'Vichea'
// localStorage.removeItem('name')
// undefined
// localStorage.getItem('name')
// null

localStorage.setItem('test',[{text : 'buy the book'}])
localStorage.getItem('test')

//Output: It mean that we cannot store the data in the list directly, we need to store in JSON file that is a text for communicate with backAPI
// localStorage.setItem('test', [{text:'buy the book'}])
// undefined
// localStorage.getItem('test')
// '[object Object]'

const data = [
    {
        id : 1,
        text :'Buy Pen',
        complete: false
    },
    {
        id : 2,
        text :'Buy Pencil',
        complete: true
    },
]

const asText = JSON.stringify(data) //convert from array -> string
console.log(asText); //[{"id":1,"text":"Buy Pen","complete":false},{"id":2,"text":"Buy Pencil","complete":true}]

const backAgain = JSON.parse(asText) //convert from string -> array
console.log(backAgain[0].text)//Buy Pen

//State; Store the function in an Array
const  STORING_KEY = 'todo-app-task';



function savingTodo(){
    localStorage.setItem(STORING_KEY, JSON.stringify(todos));
}

function loadTodos(){
    const saved = localStorage.getItem(STORING_KEY)
    if(saved === null){
        return []; //display nothing saved yet
    }
    try{
        return JSON.parse(saved)
    }
    catch{
        console.error('Saved data was damaged, strating fresh.', error);
        return [];
    }

}

function update() {
savingTodo();
render();
}

//Add the filter to the state.
let currentFilter = 'all'

function getVisilbeTodo(){
    if(currentFilter === 'active'){
        return todos.filter((todo) => !todo.complete)
    }
    else if(currentFilter === 'complete'){
        return todos.filter((todo) => todo.complete)
    }
    return todos


}

function render(){
    const visibleTodo = getVisilbeTodo();
    list.innerHTML = '';

    visibleTodo.forEach(
        (todo) => {
        // create the element
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.dataset.id = todo.id;

        const checkbox = document.createElement('input');
        checkbox.className = 'toggle';
        checkbox.type = 'checkbox';
        checkbox.checked = todo.complete;
        checkbox.setAttribute('aria-label', `Mark "${todo.text}" as done`);

        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = todo.text;

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn'
        deleteButton.type = 'button';
        deleteButton.textContent = 'Delete';

        if(todo.complete) {
            li.classList.add('completed')
        }

        // Put the piece together and add them to the page
        li.append(checkbox, span, deleteButton);
        list.appendChild(li)

            
        }

    )
        //Count the remaind task
        const remaining = todos.filter((todo) => (!todo.complete)).length;
        const word = remaining === 1 ? 'task' : 'tasks';
        countText.textContent = `${remaining} ${word} left`;

        // Empty message: show it only when nothing is visible
        emptyMessage.classList.toggle('hidden', visibleTodo.length > 0);

        // Clear button : show it only when there are complete task 
        const hasComplete = todos.some((todo) => (todo.complete))
        clearButton.classList.toggle('hidden', !hasComplete)



}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        currentFilter = button.dataset.filter; // reads data-filter="..."
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');
    render();
    });
});

function clearCompleted() {
    todos = todos.filter((todo) => !todo.completed);
    update();
}