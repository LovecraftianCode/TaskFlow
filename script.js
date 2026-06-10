const taskForm = document.getElementById("task-form");
const confirmCloseDialog = document.getElementById("confirm-close-dialog");
const openTaskFormBtn = document.getElementById("open-task-form-btn");
const closeTaskFormBtn = document.getElementById("close-task-form-btn");
const addOrUpdateTaskBtn = document.getElementById("add-or-update-task-btn");
const cancelBtn = document.getElementById("cancel-btn");
const discardBtn = document.getElementById("discard-btn");
const tasksContainer = document.getElementById("tasks-container");
const titleInput = document.getElementById("title-input");
const dateInput = document.getElementById("date-input");
const descriptionInput = document.getElementById("description-input");

const taskData = JSON.parse(localStorage.getItem("data")) || [];
let currentTask = {};
let currentFilter = "all";
let searchQuery = "";

const removeSpecialChars = (val) => {
  return val.trim().replace(/[^A-Za-z0-9\-\sáéíóúüñ]/g, '');
};

// Nueva función: Actualizar estadísticas
const updateStats = () => {
  const totalTasks = taskData.length;
  const completedTasks = taskData.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  
  const statsHTML = `
    <div class="stats">
      <div class="stat-item">
        <div class="stat-number">${totalTasks}</div>
        <div class="stat-label">Total</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">${pendingTasks}</div>
        <div class="stat-label">Pendientes</div>
      </div>
      <div class="stat-item">
        <div class="stat-number">${completedTasks}</div>
        <div class="stat-label">Completadas</div>
      </div>
    </div>
  `;
  
  const statsContainer = document.querySelector(".stats");
  if (statsContainer) {
    statsContainer.innerHTML = statsHTML;
  }
};

// Nueva función: Filtrar tareas
const getFilteredTasks = () => {
  let filtered = [...taskData];
  
  if (currentFilter === "pending") {
    filtered = filtered.filter(t => !t.completed);
  } else if (currentFilter === "completed") {
    filtered = filtered.filter(t => t.completed);
  }
  
  if (searchQuery) {
    filtered = filtered.filter(t => 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  
  return filtered;
};

// Nueva función: Toggle completado
const toggleComplete = (taskId) => {
  const task = taskData.find(t => t.id === taskId);
  if (task) {
    task.completed = !task.completed;
    localStorage.setItem("data", JSON.stringify(taskData));
    updateTaskContainer();
    updateStats();
  }
};

const addOrUpdateTask = () => {
  if (!titleInput.value.trim()) {
    alert("✨ Please provide a title for your task");
    return;
  }
  
  const dataArrIndex = taskData.findIndex((item) => item.id === currentTask.id);
  const taskObj = {
    id: `${removeSpecialChars(titleInput.value).toLowerCase().split(" ").join("-")}-${Date.now()}`,
    title: removeSpecialChars(titleInput.value),
    date: dateInput.value || new Date().toISOString().split('T')[0],
    description: removeSpecialChars(descriptionInput.value) || "Sin descripción",
    completed: currentTask.completed || false,
    createdAt: currentTask.createdAt || new Date().toISOString()
  };

  if (dataArrIndex === -1) {
    taskData.unshift(taskObj);
  } else {
    taskData[dataArrIndex] = taskObj;
  }

  localStorage.setItem("data", JSON.stringify(taskData));
  updateTaskContainer();
  updateStats();
  reset();
};

const updateTaskContainer = () => {
  const filteredTasks = getFilteredTasks();
  
  if (filteredTasks.length === 0) {
    tasksContainer.innerHTML = `
      <div class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
        </svg>
        <p>${searchQuery ? "No tasks match your search" : "No tasks yet. Create your first task!"}</p>
      </div>
    `;
    return;
  }
  
  tasksContainer.innerHTML = filteredTasks.map(({ id, title, date, description, completed }) => `
    <div class="task" id="${id}" style="opacity: ${completed ? '0.8' : '1'}; border-left-color: ${completed ? 'var(--secondary)' : 'var(--primary)'}">
      <p>
        <input type="checkbox" ${completed ? 'checked' : ''} onchange="toggleComplete('${id}')" style="margin-right: 10px; cursor: pointer;">
        <strong>Title:</strong> ${completed ? `<s>${title}</s>` : title}
      </p>
      <p><strong>📅 Date:</strong> ${date}</p>
      <p><strong>📝 Description:</strong> ${completed ? `<s>${description}</s>` : description}</p>
      <div class="task-buttons">
        <button onclick="editTask(this)" type="button" class="btn-edit">✏️ Edit</button>
        <button onclick="deleteTask(this)" type="button" class="btn-delete">🗑️ Delete</button>
      </div>
    </div>
  `).join('');
};

const deleteTask = (buttonEl) => {
  if (confirm("¿Are you sure you want to delete this task?")) {
    const dataArrIndex = taskData.findIndex(
      (item) => item.id === buttonEl.closest('.task').id
    );
    taskData.splice(dataArrIndex, 1);
    localStorage.setItem("data", JSON.stringify(taskData));
    updateTaskContainer();
    updateStats();
  }
};

const editTask = (buttonEl) => {
  const dataArrIndex = taskData.findIndex(
    (item) => item.id === buttonEl.closest('.task').id
  );
  currentTask = { ...taskData[dataArrIndex] };
  titleInput.value = currentTask.title;
  dateInput.value = currentTask.date;
  descriptionInput.value = currentTask.description;
  addOrUpdateTaskBtn.textContent = "Update Task";
  taskForm.classList.remove("hidden");
};

const reset = () => {
  addOrUpdateTaskBtn.textContent = "Add Task";
  titleInput.value = "";
  dateInput.value = "";
  descriptionInput.value = "";
  taskForm.classList.add("hidden");
  currentTask = {};
};

// Nueva función: Crear barra de búsqueda y filtros dinámicamente
const createControls = () => {
  const controlsHTML = `
    <div class="search-bar">
      <input type="text" id="search-input" class="search-input" placeholder="🔍 Search tasks..." autocomplete="off">
    </div>
    <div class="filter-buttons">
      <button class="filter-btn ${currentFilter === 'all' ? 'active' : ''}" data-filter="all">All</button>
      <button class="filter-btn ${currentFilter === 'pending' ? 'active' : ''}" data-filter="pending">Pending</button>
      <button class="filter-btn ${currentFilter === 'completed' ? 'active' : ''}" data-filter="completed">Completed</button>
    </div>
  `;
  
  const todoApp = document.querySelector('.todo-app');
  const existingControls = document.querySelector('.stats-bar');
  
  if (existingControls) {
    existingControls.innerHTML = `
      ${controlsHTML}
      <div class="stats"></div>
    `;
  } else {
    const statsBar = document.createElement('div');
    statsBar.className = 'stats-bar';
    statsBar.innerHTML = controlsHTML + '<div class="stats"></div>';
    todoApp.insertBefore(statsBar, todoApp.firstChild);
  }
  
  // Event listeners para filtros
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      currentFilter = e.target.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      updateTaskContainer();
    });
  });
  
  // Event listener para búsqueda
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      updateTaskContainer();
    });
  }
};

// Inicialización
if (taskData.length) {
  updateTaskContainer();
}
updateStats();
createControls();

// Event Listeners
openTaskFormBtn.addEventListener("click", () => taskForm.classList.remove("hidden"));
closeTaskFormBtn.addEventListener("click", closeModalHandler);
cancelBtn.addEventListener("click", () => confirmCloseDialog.close());
discardBtn.addEventListener("click", () => {
  confirmCloseDialog.close();
  reset();
});

function closeModalHandler() {
  const formInputsContainValues = titleInput.value || dateInput.value || descriptionInput.value;
  const formInputValuesUpdated = titleInput.value !== currentTask.title || 
                                 dateInput.value !== currentTask.date || 
                                 descriptionInput.value !== currentTask.description;
  
  if (formInputsContainValues && (formInputValuesUpdated || Object.keys(currentTask).length === 0)) {
    confirmCloseDialog.showModal();
  } else {
    reset();
  }
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addOrUpdateTask();
});

// Hacer toggleComplete global
window.toggleComplete = toggleComplete;
window.editTask = editTask;
window.deleteTask = deleteTask;