const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const emptyMessage = document.getElementById("emptyMessage");

//progress bar
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

function updateProgress() {
  const tasks = taskList.querySelectorAll("li");
  const totalTasks = tasks.length;
  const completedCount = taskList.querySelectorAll("li.completed").length;
  const remainingCount = totalTasks - completedCount;
  const percentage =
    totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  progressText.textContent = percentage + "%";
  progressFill.style.width = percentage + "%";

  document.getElementById("totalTasks").textContent = totalTasks;
  document.getElementById("completedTasks").textContent = completedCount;
  document.getElementById("remainingTasks").textContent = remainingCount;
}

// Function to add a new task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  // Create a new task item
  const taskItem = document.createElement("li");

  const taskTextElement = document.createElement("span");
  taskTextElement.textContent = taskText;

  //completed button
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Complete";
  completeBtn.classList.add("complete-btn");

  completeBtn.addEventListener("click", function () {
    taskItem.classList.toggle("completed");

    if (taskItem.classList.contains("completed")) {
      completeBtn.textContent = "Completed ✓";
    } else {
      completeBtn.textContent = "Complete";
    }

    updateProgress();
  });

  // Create a delete button for the task
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  taskItem.appendChild(taskTextElement);
  emptyMessage.style.display = "none";

  taskItem.appendChild(completeBtn);
  taskItem.appendChild(deleteBtn);

  taskList.appendChild(taskItem);
  updateProgress(); // Update progress when a new task is added

  deleteBtn.addEventListener("click", function () {
    taskItem.remove();
    if (taskList.children.length === 0) {
      emptyMessage.style.display = "block";
    }
    updateProgress();
  });

  taskInput.value = "";
}

addBtn.addEventListener("click", function () {
  addTask();
});

//filter tasks
let currentFilter = "all";
const filterButtons = document.querySelectorAll(".filter");

function filterTasks() {
  const tasks = taskList.querySelectorAll("li");

  tasks.forEach(function (task) {
    const isCompleted = task.classList.contains("completed");

    // এখানে filter logic লিখবে

    if (currentFilter === "all") {
      task.style.display = "flex";
    } else if (currentFilter === "completed" && isCompleted) {
      task.style.display = "flex";
    } else if (currentFilter === "active" && !isCompleted) {
      task.style.display = "flex";
    } else {
      task.style.display = "none";
    }
  });
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;
    filterTasks();
  });
});

//all delete button
const clearBtn = document.getElementById("clearBtn");
clearBtn.addEventListener("click", function () {
  const completedTasks = taskList.querySelectorAll("li.completed");

  completedTasks.forEach(function (task) {
    task.remove();
  });

  if (taskList.children.length === 0) {
    emptyMessage.style.display = "block";
  }

  updateProgress();
});

updateProgress();
