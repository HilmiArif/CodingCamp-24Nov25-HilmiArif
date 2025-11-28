// DOM elements
const todoInput    = document.getElementById('todoInput');
const dateInput    = document.getElementById('dateInput');
const addBtn       = document.getElementById('addBtn');
const filterBtn    = document.getElementById('filterBtn');
const deleteAllBtn = document.getElementById('deleteAllBtn');
const todoList     = document.getElementById('todoList');

// Todo Array
let todos = [];
let filterStatus = 'all'; // all, pending, completed

// Initialize app
function init() {
    loadTodos();
    renderTodos();
    setupEventListener();
}

// Setup Event Listener
function setupEventListener() {
    addBtn.addEventListener('click', (e) => {
        e.preventDefault();
        addTodo();
    });

    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addTodo();
        }
    });

    filterBtn.addEventListener('click', toggleFilter);
    deleteAllBtn.addEventListener('click', deleteAllTodos);
}

// Add todo
function addTodo() {
    const task = todoInput.value.trim();
    const date = dateInput.value;

    if (!task) {
        alert('Please enter a task');
        return;
    }

    const todo = {
        id: Date.now(),
        task: task,
        date: date || 'No Date',
        completed: false,
        createdAt: new Date().toISOString()
    };

    todos.push(todo);
    saveTodos();
    renderTodos();

    // Clear Inputs
    todoInput.value = '';
    dateInput.value = '';
    todoInput.focus();
}

// Toggle Completed Status
function toggleCompleted(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

// Delete specific todo
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

// Delete All Todo
function deleteAllTodos() {
    if (todos.length === 0) {
        alert('No task to delete');
        return;
    }

    if (confirm('Are you sure you want to delete all tasks?')) {
        todos = [];
        saveTodos();
        renderTodos();
    }
}

// Toggle filter
function toggleFilter() {
    const filters = ['all', 'pending', 'completed'];
    const currentIndex = filters.indexOf(filterStatus);
    filterStatus = filters[(currentIndex + 1) % filters.length];

    const filterText = filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1);
    filterBtn.textContent = `FILTER: ${filterText}`;

    renderTodos();
}

// Get filtered todos
function getFilteredTodos() {
    if (filterStatus === 'completed') {
        return todos.filter(t => t.completed);
    } 
    if (filterStatus === 'pending') {
        return todos.filter(t => !t.completed);
    }
    return todos;
}

// Render todos
function renderTodos() {
    const filteredTodos = getFilteredTodos();

    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<div class="empty-state">No task found</div>';
        return;
    }

    todoList.innerHTML = filteredTodos.map(todo => `
        <div class="todo-item">
            <div class="task-name ${todo.completed ? 'completed' : ''}">${todo.task}</div>
            <div class="task-date">${formatDate(todo.date)}</div>
            <div>
                <span class="status-badge ${todo.completed ? 'status-completed' : 'status-pending'}">
                    ${todo.completed ? 'Completed' : 'Pending'}
                </span>
            </div>
            <div class="item-actions">
                <button class="btn-complete" onclick="toggleCompleted(${todo.id})">
                    ${todo.completed ? 'Undo' : 'Done'}
                </button>
                <button class="btn-delete" onclick="deleteTodo(${todo.id})">
                    Delete
                </button>
            </div>
        </div>
    `).join('');
}

// Format date
function formatDate(dateString) {
    if (dateString === 'No Date') return dateString;

    const date = new Date(dateString);
    if (isNaN(date)) return 'No Date';

    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Save todos to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Load todos from localStorage
function loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
    }
}

// Initialize app
document.addEventListener('DOMContentLoaded', init);
