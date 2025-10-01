const STORAGE_KEY = 'tasks_simple';

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}
function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

let tasks = loadTasks();

const addForm = document.getElementById('addForm');
const titleInput = document.getElementById('taskTitle');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const progressBar = document.getElementById('progressBar');
const progressLabel = document.getElementById('progressLabel');

addForm.addEventListener('submit', e => {
  e.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;
  const task = { id: uid(), title, completed: false };
  tasks.unshift(task);
  saveTasks(tasks);
  titleInput.value = '';
  renderTasks();
});

function renderTasks() {
  taskList.innerHTML = '';
  emptyState.style.display = tasks.length ? 'none' : 'block';

  tasks.forEach(task => {
    const el = document.createElement('div');
    el.className = 'task';

    el.innerHTML = `
      <div class="left">
        <input type="checkbox" ${task.completed ? 'checked' : ''}>
        <div class="title ${task.completed ? 'done' : ''}">${task.title}</div>
      </div>
      <div class="actions">
        <button onclick="deleteTask('${task.id}')">🗑</button>
      </div>`;

    el.querySelector('input').addEventListener('change', () => toggleComplete(task.id));
    taskList.appendChild(el);
  });

  updateProgress();
}

function toggleComplete(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  saveTasks(tasks);
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks(tasks);
  renderTasks();
}

function updateProgress() {
  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  progressBar.style.width = pct + '%';
  progressLabel.textContent = `${done} of ${total} tasks completed (${pct}%)`;
}

renderTasks();
