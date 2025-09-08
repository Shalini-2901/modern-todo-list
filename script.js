// DOM Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Load tasks from localStorage
window.onload = () => {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => addTaskToDOM(task.text, task.completed));
}

// Add new task
addBtn.addEventListener('click', () => {
  const task = taskInput.value.trim();
  if(task) {
    addTaskToDOM(task);
    saveTask(task);
    taskInput.value = '';
  }
});

// Add task to DOM
function addTaskToDOM(taskText, completed=false) {
  const li = document.createElement('li');
  li.className = `flex justify-between items-center p-3 rounded-xl shadow ${
    completed ? 'bg-green-100 line-through text-gray-400' : 'bg-gray-50'
  }`;

  li.innerHTML = `
    <span class="flex-1 cursor-pointer">${taskText}</span>
    <div class="flex gap-2">
      <button class="completeBtn text-green-500 hover:text-green-700">
        <i class="fa fa-check"></i>
      </button>
      <button class="deleteBtn text-red-500 hover:text-red-700">
        <i class="fa fa-trash"></i>
      </button>
    </div>
  `;

  // Toggle complete
  li.querySelector('.completeBtn').addEventListener('click', () => {
    li.classList.toggle('bg-green-100');
    li.classList.toggle('line-through');
    li.classList.toggle('text-gray-400');
    updateTaskStorage();
  });

  // Delete task
  li.querySelector('.deleteBtn').addEventListener('click', () => {
    li.remove();
    updateTaskStorage();
  });

  taskList.appendChild(li);
}

// Save task to localStorage
function saveTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push({text: taskText, completed: false});
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Update tasks in localStorage
function updateTaskStorage() {
  const tasks = [];
  taskList.querySelectorAll('li').forEach(li => {
    const text = li.querySelector('span').textContent;
    const completed = li.classList.contains('line-through');
    tasks.push({text, completed});
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
