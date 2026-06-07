let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById('task-input');
  const priority = document.getElementById('priority-select').value;
  const category = document.getElementById('category-select').value;
  const title = input.value.trim();

  if (!title) {
    input.focus();
    input.classList.add('is-invalid');
    setTimeout(() => input.classList.remove('is-invalid'), 1500);
    return;
  }

  const task = {
    id: Date.now(),
    title,
    priority,
    category,
    completed: false,
    createdAt: new Date().toLocaleDateString(),
  };

  tasks.unshift(task);
  saveTasks();
  input.value = '';
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

function clearCompleted() {
  tasks = tasks.filter((t) => !t.completed);
  saveTasks();
  renderTasks();
}

function filterTasks(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  renderTasks();
}

function getFilteredTasks() {
  switch (currentFilter) {
    case 'pending':
      return tasks.filter((t) => !t.completed);
    case 'completed':
      return tasks.filter((t) => t.completed);
    case 'high':
      return tasks.filter((t) => t.priority === 'high');
    default:
      return tasks;
  }
}

function updateStats() {
  document.getElementById('total-count').textContent = tasks.length;
  document.getElementById('pending-count').textContent = tasks.filter((t) => !t.completed).length;
  document.getElementById('completed-count').textContent = tasks.filter((t) => t.completed).length;
  document.getElementById('high-count').textContent = tasks.filter((t) => t.priority === 'high').length;
  document.getElementById('task-count').textContent = `${tasks.length} task${tasks.length !== 1 ? 's' : ''}`;
}

function renderTasks() {
  const list = document.getElementById('task-list');
  const empty = document.getElementById('empty-state');
  const filtered = getFilteredTasks();

  updateStats();

  if (filtered.length === 0) {
    list.innerHTML = '';
    empty.classList.remove('d-none');
    return;
  }

  empty.classList.add('d-none');
  list.innerHTML = filtered
    .map(
      (task) => `
    <div class="task-item ${task.completed ? 'completed' : ''}">
      <input
        type="checkbox"
        class="task-checkbox"
        ${task.completed ? 'checked' : ''}
        onchange="toggleTask(${task.id})"
      />
      <span class="task-title">${task.title}</span>
      <span class="priority-badge priority-${task.priority}">${task.priority}</span>
      <span class="category-badge">${task.category}</span>
      <small class="text-muted d-none d-md-inline">${task.createdAt}</small>
      <button class="btn-delete" onclick="deleteTask(${task.id})" title="Delete">
        <i class="bi bi-trash"></i>
      </button>
    </div>
  `
    )
    .join('');
}

document.getElementById('task-input').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

renderTasks();
