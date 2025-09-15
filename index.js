const taskName = document.getElementById('taskName');
const taskTag = document.getElementById('taskTag');
const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');
const doneCount = document.getElementById('doneCount');

let tasks = [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const stored = localStorage.getItem('tasks');
  tasks = stored ? JSON.parse(stored) : [];
  tasks = tasks.map(task => ({
    ...task,
    date: task.date || new Date().toLocaleDateString('pt-BR')
  }));
}

function updateDoneCount() {
  const completed = tasks.filter(task => task.done).length;
  doneCount.textContent = completed;
}

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = `task ${task.done ? 'done' : ''}`;
    li.dataset.id = task.id;

    const info = document.createElement('div');
    info.className = 'task-info';

    const title = document.createElement('span');
    title.className = 'task-title';
    title.textContent = task.name;

    const tag = document.createElement('span');
    tag.className = 'task-tag';
    tag.textContent = task.tag;

    const date = document.createElement('span');
    date.className = 'task-date';
    date.textContent = 'Criado em: ' + task.date;

    info.appendChild(title);
    info.appendChild(tag);
    info.appendChild(date);

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const doneBtn = document.createElement('button');
    doneBtn.className = 'done-btn';
    doneBtn.textContent = task.done ? '✓' : 'Concluir';
    doneBtn.addEventListener('click', () => {
      task.done = !task.done;
      saveTasks();
      renderTasks();
      updateDoneCount();
    });

    actions.appendChild(doneBtn);

    li.appendChild(info);
    li.appendChild(actions);
    taskList.appendChild(li);
  });

  updateDoneCount();
}

function addNewTask(e) {
  e.preventDefault();
  const name = taskName.value.trim();
  const tag = taskTag.value.trim();

  if (!name) {
    taskName.focus();
    return;
  }

  const newTask = {
    id: Date.now(),
    name,
    tag: tag || '',
    done: false,
    date: new Date().toLocaleDateString('pt-BR')
  };

  tasks.push(newTask);
  saveTasks();
  taskName.value = '';
  taskTag.value = '';
  renderTasks();
}

taskForm.addEventListener('submit', addNewTask);

loadTasks();
renderTasks();