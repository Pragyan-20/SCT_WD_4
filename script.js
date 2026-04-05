const taskInput = document.getElementById('task-input');
const dateInput = document.getElementById('date-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

let isEditMode = false;
let currentEditItem = null;

addBtn.addEventListener('click', () => {
    const task = taskInput.value.trim();
    const date = dateInput.value;

    if (!task) return alert("Please enter a task!");

    if (isEditMode) {
        updateTask(task, date);
    } else {
        createTask(task, date);
    }

    resetInputs();
});

function createTask(task, date) {
    const li = document.createElement('li');
    li.className = 'todo-item';
    
    const formattedDate = date ? date.replace('T', ' | ') : 'No deadline';

    li.innerHTML = `
        <div class="item-main">
            <span class="task-text">${task}</span>
            <div class="controls">
                <button onclick="toggleComplete(this)">Done</button>
                <button onclick="editTask(this)" style="background: #eab308">Edit</button>
                <button onclick="deleteTask(this)" style="background: #ef4444; color: white">X</button>
            </div>
        </div>
        <div class="date-text">Due: ${formattedDate}</div>
    `;

    todoList.appendChild(li);
}

function toggleComplete(btn) {
    btn.closest('.todo-item').classList.toggle('completed');
}

function deleteTask(btn) {
    btn.closest('.todo-item').remove();
}

function editTask(btn) {
    const item = btn.closest('.todo-item');
    const text = item.querySelector('.task-text').textContent;
    
    taskInput.value = text;
    addBtn.textContent = "UPDATE TASK";
    isEditMode = true;
    currentEditItem = item;
}

function updateTask(newTask, newDate) {
    currentEditItem.querySelector('.task-text').textContent = newTask;
    const dateDisplay = newDate ? newDate.replace('T', ' | ') : 'No deadline';
    currentEditItem.querySelector('.date-text').textContent = `Due: ${dateDisplay}`;
    
    addBtn.textContent = "ADD TASK";
    isEditMode = false;
    currentEditItem = null;
}

function resetInputs() {
    taskInput.value = '';
    dateInput.value = '';
}