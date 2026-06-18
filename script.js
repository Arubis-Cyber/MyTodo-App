const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const themeToggle = document.getElementById('theme-toggle');

// Initialize theme from localStorage or system preference
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = savedTheme || (prefersDark ? 'dark' : 'light');
  setTheme(theme);
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  setTheme(newTheme);
}

themeToggle.addEventListener('click', toggleTheme);

function createTodoItem(text) {
  const li = document.createElement('li');
  li.className = 'todo-item';

  const span = document.createElement('span');
  span.className = 'todo-text';
  span.textContent = text;
  span.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete-button';
  deleteButton.textContent = 'Delete';
  deleteButton.type = 'button';
  deleteButton.addEventListener('click', () => {
    li.remove();
    updateEmptyState();
  });

  li.appendChild(span);
  li.appendChild(deleteButton);
  return li;
}

function updateEmptyState() {
  const existingEmpty = document.querySelector('.empty-state');
  if (todoList.children.length === 0) {
    if (!existingEmpty) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'No todos yet. Add one above.';
      todoList.appendChild(empty);
    }
  } else if (existingEmpty) {
    existingEmpty.remove();
  }
}

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (!text) {
    return;
  }
  const todoItem = createTodoItem(text);
  const emptyState = document.querySelector('.empty-state');
  if (emptyState) {
    emptyState.remove();
  }
  todoList.appendChild(todoItem);
  todoInput.value = '';
  todoInput.focus();
});

updateEmptyState();
initTheme();
