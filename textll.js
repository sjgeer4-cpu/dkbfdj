const addTaskBtn = document.getElementById("addTaskBtn");
const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("prioritySelect");
const alertTime = document.getElementById("alertTime");
const taskList = document.getElementById("taskList");
const alertSound = document.getElementById("alertSound");

let tasks = [];

addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  const priority = prioritySelect.value;
  const time = alertTime.value;

  if (!text) {
    alert("يرجى إدخال مهمة");
    return;
  }

  const task = { text, priority, time };
  tasks.push(task);
  displayTasks();
  taskInput.value = "";

  if (time) {
    scheduleAlert(task);
  }
});

function displayTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.classList.add(task.priority);
    li.textContent = `${task.text} (${task.priority})`;
    taskList.appendChild(li);
  });
}

function scheduleAlert(task) {
  const now = new Date();
  const [hours, minutes] = task.time.split(":");
  const alertTime = new Date();
  alertTime.setHours(hours, minutes, 0, 0);

  const delay = alertTime - now;
  if (delay > 0) {
    setTimeout(() => {
      alertSound.play();
      alert(`تنبيه: ${task.text}`);
    }, delay);
  }
}