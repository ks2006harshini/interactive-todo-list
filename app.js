// Load saved tasks when the page starts.
var tasks = loadTasks();
var currentFilter = "all";

var form = document.getElementById("form");
var input = document.getElementById("text");
var list = document.getElementById("list");
var count = document.getElementById("count");
var emptyMessage = document.getElementById("empty-message");
var clearButton = document.getElementById("clear-completed");
var filterButtons = document.querySelectorAll(".filter");

// Read tasks from localStorage safely.
function loadTasks() {
  try {
    var savedTasks = JSON.parse(localStorage.getItem("tasks"));
    return Array.isArray(savedTasks) ? savedTasks : [];
  } catch (error) {
    return [];
  }
}

// Save the tasks array as a string.
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks on the page.
function renderTasks() {
  list.innerHTML = "";

  var visibleTasks = tasks.filter(function (task) {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  visibleTasks.forEach(function (task) {
    var item = document.createElement("li");
    item.className = "task-item" + (task.done ? " done" : "");
    item.dataset.id = task.id;

    var taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    var toggleButton = document.createElement("button");
    toggleButton.className = "task-action";
    toggleButton.textContent = task.done ? "Undo" : "Done";
    toggleButton.dataset.action = "toggle";
    toggleButton.type = "button";

    var deleteButton = document.createElement("button");
    deleteButton.className = "task-action delete";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    deleteButton.type = "button";

    item.append(taskText, toggleButton, deleteButton);
    list.append(item);
  });

  var remaining = tasks.filter(function (task) {
    return !task.done;
  }).length;

  count.textContent = remaining + (remaining === 1 ? " task left" : " tasks left");
  emptyMessage.hidden = visibleTasks.length > 0;

  filterButtons.forEach(function (button) {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });
}

// Add a task when the form is submitted.
form.addEventListener("submit", function (event) {
  event.preventDefault();

  var taskText = input.value.trim();
  if (taskText === "") return;

  tasks.push({
    id: Date.now(),
    text: taskText,
    done: false
  });

  input.value = "";
  saveTasks();
  renderTasks();
  input.focus();
});

// Handle Done and Delete using one list click listener.
list.addEventListener("click", function (event) {
  var action = event.target.dataset.action;
  if (!action) return;

  var item = event.target.closest("li");
  if (!item) return;

  var taskId = Number(item.dataset.id);

  if (action === "delete") {
    tasks = tasks.filter(function (task) {
      return task.id !== taskId;
    });
  }

  if (action === "toggle") {
    tasks.forEach(function (task) {
      if (task.id === taskId) task.done = !task.done;
    });
  }

  saveTasks();
  renderTasks();
});

// Change the task filter.
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

// Remove every completed task.
clearButton.addEventListener("click", function () {
  tasks = tasks.filter(function (task) {
    return !task.done;
  });
  saveTasks();
  renderTasks();
});

// First display.
renderTasks();
