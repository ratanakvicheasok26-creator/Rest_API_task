
// 1.select elements you need, Connect the js with html
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const errorMessage = document.querySelector('#error-message');
const list = document.querySelector('#todo-list');
const emptyMessage = document.querySelector('#empty-message');
const countText = document.querySelector('#todo-count');
const clearButton = document.querySelector('#clear-completed');
const filterButtons = document.querySelectorAll('.filter-button');

//2. Experiment in the console.
document.querySelector('h1').textContent = 'Changed by JavaScript!';
document.querySelector('#todo-count').textContent = '0 tesk left';
document.querySelector('#error-message').textContent = 'This is an error';
document.querySelector('#empty-message').classList.add('hidden');
document.querySelector('#empty-message').classList.remove('hidden');
document.querySelector('#todo-input').value = 'Typed by JavaScript';



//event listener, when the user click submit it will send to broswer to see it.
form.addEventListener('submit',async (event) =>{
    event.preventDefault()

    const text = input.value.trim()

    if(text === ''){
        errorMessage.textContent = 'Please type a task first'
        return;
    }
    errorMessage.textContent=''
    const added = await added;
    if(added){
        input.value = ''
    }

    input.focus()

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

//Function
function showError(error){
    console.error(error)
    if(error instanceof TypeError){
        errorMessage.textContent = 'Could not reach the server. Is it running?';
    }
    else{
        errorMessage.textContent = error.message
    }

}
async function loadTodos(){
    try{
        todos = await apiRequest('/tasks')
        render();
    }
    catch(error){
        showError(error)

    }
}
async function addTodo(text){
    try{
        const newTodo = await apiRequest('/tasks', {
            method : 'POST',
            body : {
             text : text
            }
        })

    todos.push(newTodo);
    render();
    return true;
    }
    catch(error){
        showError(error)
        return false;
    }
}

//The solution: event delegation.

list.addEventListener('click', 
    (events) =>{
        console.log('You clicked', events.target);
    }
);

//Write the two state functions.
async function toggleTodo(id){
    const todo = todos.find((todo) => todo.id === id)
    try{
        const updated = await apiRequest(`/tasks/${id}`, {
            method : 'PATCH',
            body:{completed : !todo.completed}
        });
        todos = todos.map((t) => t.id === id ? updated : t)

    }
    catch(error){
        showError(error)
    }
    render()

}

async function deleteTodo(id){
    try{
        await apiRequest(`/tasks/${id}`, {method : 'DELETE'})
        todos = todos.filter((t) => t.id !== id)
        render()
    }
    catch(error){
        showError(error)
    }

}
async function clearcompleted() {
    const completed = todos.filter((t) => t.completed)
    try{
        await Promise.all(
            completed.map((t) => apiRequest(`/tasks/${t.id}`, {method : 'DELETE'}))
        )
    }
    catch(error){
        showError(error)
    }
    await loadTodos();
}

list.addEventListener('click', 
    (events) =>{
        const li = events.target.closest('.todo-item')
        if(!li) return;

        const id = Number(li.dataset.id);

        if (events.target.classList.contains('toggle')){
            toggleTodo(id);
        }

        else if(events.target.classList.contains    ('delete-btn')){
            deleteTodo(id);

        }
            
    }
);

//Saving tasks with localStorage
// // This is the output of localStorage saving:
// localStorage.setItem('name', 'Vichea')
// undefined
// localStorage.getItem('name')
// 'Vichea'
// localStorage.removeItem('name')
// undefined
// localStorage.getItem('name')
// null
//Output: It mean that we cannot store the data in the list directly, we need to store in JSON file that is a text for communicate with backAPI
// localStorage.setItem('test', [{text:'buy the book'}])
// undefined
// localStorage.getItem('test')
// '[object Object]'

const data = [
    {
        id : 1,
        text :'Buy Pen',
        completed: false
    },
    {
        id : 2,
        text :'Buy Pencil',
        completed: true
    },
]

const asText = JSON.stringify(data) //convert from array -> string
console.log(asText); //[{"id":1,"text":"Buy Pen","completed":false},{"id":2,"text":"Buy Pencil","completed":true}]

const backAgain = JSON.parse(asText) //convert from string -> array
console.log(backAgain[0].text)//Buy Pen

//State
let todos = []

//Add the filter to the state.
let currentFilter = 'all'

function getVisilbeTodo(){
    if(currentFilter === 'active'){
        return todos.filter((todo) => (!todo.completed))
    }
    if(currentFilter === 'completed'){
        return todos.filter((todo) => (todo.completed))
    }
    return todos;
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
        checkbox.checked = todo.completed;
        checkbox.setAttribute('aria-label', `Mark "${todo.text}" as done`);

        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = todo.text;

        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn'
        deleteButton.type = 'button';
        deleteButton.textContent = 'Delete';

        if(todo.completed) {
            li.classList.add('completed')
        }

        // Put the piece together and add them to the page
        li.append(checkbox, span, deleteButton);
        list.appendChild(li)

            
        }

    )
        //Count the remaind task
        const remaining = todos.filter((todo) => !todo.completed).length;
        const word = remaining === 1 ? 'task' : 'tasks';
        countText.textContent = `${remaining} ${word} left`;

        // Empty message: show it only when nothing is visible
        emptyMessage.classList.toggle('hidden', visibleTodo.length > 0);

        // Clear button : show it only when there are completed task 
        const hascompleted = todos.some((todo) => (todo.completed))
        clearButton.classList.toggle('hidden', !hascompleted)

       
    


}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        currentFilter = button.dataset.filter; // reads data-filter="..."
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');
    render();
    });
});



clearButton.addEventListener('click', clearcompleted)
//5. Start the app
render();
loadTodos();