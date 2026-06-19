

document.addEventListener("DOMContentLoaded", () => {

  
  const STORAGE_KEYS = {
    tasks: "dashboard_tasks",
    links: "dashboard_links",
    theme: "dashboard_theme",
    userName: "dashboard_user_name",
    pomodoroLength: "dashboard_pomodoro_length",
  };


  const clockEl = document.getElementById("clock");
  const dateDisplayEl = document.getElementById("dateDisplay");
  const greetingTextEl = document.getElementById("greetingText");
  const editNameBtn = document.getElementById("editNameBtn");
  const nameForm = document.getElementById("nameForm");
  const nameInput = document.getElementById("nameInput");

  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

  function pad(num) {
    return String(num).padStart(2, "0");
  }

  function getGreetingPhrase(hour) {
    if (hour < 5) return "Good Night";
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  }

  function updateClock() {
    const now = new Date();
    clockEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    dateDisplayEl.textContent = `${dayNames[now.getDay()]}, ${monthNames[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;
    updateGreetingText(now.getHours());
  }

  function updateGreetingText(hour) {
    const name = localStorage.getItem(STORAGE_KEYS.userName);
    const phrase = getGreetingPhrase(hour);
    greetingTextEl.textContent = name ? `${phrase}, ${name}` : phrase;
  }

  editNameBtn.addEventListener("click", () => {
    nameForm.classList.toggle("hidden");
    if (!nameForm.classList.contains("hidden")) {
      nameInput.value = localStorage.getItem(STORAGE_KEYS.userName) || "";
      nameInput.focus();
    }
  });

  nameForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = nameInput.value.trim();
    if (value) {
      localStorage.setItem(STORAGE_KEYS.userName, value);
    } else {
      localStorage.removeItem(STORAGE_KEYS.userName);
    }
    nameForm.classList.add("hidden");
    updateGreetingText(new Date().getHours());
  });

  updateClock();
  setInterval(updateClock, 1000);

  
  const themeToggleBtn = document.getElementById("themeToggle");
  const rootHtml = document.documentElement;

  function applyTheme(theme) {
    if (theme === "dark") {
      rootHtml.setAttribute("data-theme", "dark");
      themeToggleBtn.textContent = "☀️";
    } else {
      rootHtml.removeAttribute("data-theme");
      themeToggleBtn.textContent = "🌙";
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme) || "light";
  applyTheme(savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const isDark = rootHtml.getAttribute("data-theme") === "dark";
    const newTheme = isDark ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem(STORAGE_KEYS.theme, newTheme);
  });

  
  const timerDisplay = document.getElementById("timerDisplay");
  const startBtn = document.getElementById("startBtn");
  const stopBtn = document.getElementById("stopBtn");
  const resetBtn = document.getElementById("resetBtn");
  const timerLengthInput = document.getElementById("timerLength");
  const applyTimerBtn = document.getElementById("applyTimerBtn");

  let pomodoroMinutes = parseInt(localStorage.getItem(STORAGE_KEYS.pomodoroLength), 10) || 25;
  timerLengthInput.value = pomodoroMinutes;

  let remainingSeconds = pomodoroMinutes * 60;
  let timerInterval = null;
  let isRunning = false;

  function formatTime(totalSeconds) {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${pad(m)}:${pad(s)}`;
  }

  function renderTimer() {
    timerDisplay.textContent = formatTime(remainingSeconds);
  }

  function startTimer() {
    if (isRunning) return;
    if (remainingSeconds <= 0) return;
    isRunning = true;
    timerInterval = setInterval(() => {
      remainingSeconds--;
      renderTimer();
      if (remainingSeconds <= 0) {
        stopTimer();
        timerDisplay.textContent = "00:00";
      }
    }, 1000);
  }

  function stopTimer() {
    isRunning = false;
    clearInterval(timerInterval);
    timerInterval = null;
  }

  function resetTimer() {
    stopTimer();
    remainingSeconds = pomodoroMinutes * 60;
    renderTimer();
  }

  startBtn.addEventListener("click", startTimer);
  stopBtn.addEventListener("click", stopTimer);
  resetBtn.addEventListener("click", resetTimer);

  applyTimerBtn.addEventListener("click", () => {
    let value = parseInt(timerLengthInput.value, 10);
    if (isNaN(value) || value < 1) value = 1;
    if (value > 120) value = 120;
    timerLengthInput.value = value;
    pomodoroMinutes = value;
    localStorage.setItem(STORAGE_KEYS.pomodoroLength, String(pomodoroMinutes));
    resetTimer();
  });

  renderTimer();


  const taskForm = document.getElementById("taskForm");
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");
  const taskWarning = document.getElementById("taskWarning");
  const sortSelect = document.getElementById("sortSelect");

  let tasks = loadTasks();
  let currentSort = "default";

  function loadTasks() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.tasks));
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  }

  function saveTasks() {
    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
  }

  function getSortedTasks() {
    const copy = [...tasks];
    switch (currentSort) {
      case "alpha-asc":
        return copy.sort((a, b) => a.text.localeCompare(b.text));
      case "alpha-desc":
        return copy.sort((a, b) => b.text.localeCompare(a.text));
      case "status":
        return copy.sort((a, b) => Number(a.completed) - Number(b.completed));
      default:
        return copy;
    }
  }

  function renderTasks() {
    taskList.innerHTML = "";
    const sorted = getSortedTasks();

    sorted.forEach((task) => {
      const li = document.createElement("li");
      li.className = "task-item" + (task.completed ? " completed" : "");
      li.dataset.id = task.id;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-checkbox";
      checkbox.checked = task.completed;
      checkbox.addEventListener("change", () => toggleComplete(task.id));

      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = task.text;
      span.contentEditable = "true";
      span.spellcheck = false;
      span.addEventListener("blur", () => editTask(task.id, span.textContent));
      span.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          span.blur();
        }
      });

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "btn-danger";
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", () => deleteTask(task.id));

      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(deleteBtn);
      taskList.appendChild(li);
    });
  }

  function isDuplicateTask(text, excludeId = null) {
    const normalized = text.trim().toLowerCase();
    return tasks.some(
      (t) => t.id !== excludeId && t.text.trim().toLowerCase() === normalized
    );
  }

  function addTask(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    if (isDuplicateTask(trimmed)) {
      taskWarning.classList.remove("hidden");
      return;
    }
    taskWarning.classList.add("hidden");

    tasks.push({
      id: Date.now().toString(),
      text: trimmed,
      completed: false,
    });
    saveTasks();
    renderTasks();
  }

  function editTask(id, newText) {
    const trimmed = newText.trim();
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    if (!trimmed) {
      deleteTask(id);
      return;
    }

    if (isDuplicateTask(trimmed, id)) {
      taskWarning.classList.remove("hidden");
      renderTasks(); // revert visual edit to stored value
      return;
    }
    taskWarning.classList.add("hidden");

    task.text = trimmed;
    saveTasks();
    renderTasks();
  }

  function toggleComplete(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
  }

  function deleteTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    saveTasks();
    renderTasks();
  }

  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addTask(taskInput.value);
    taskInput.value = "";
    taskInput.focus();
  });

  taskInput.addEventListener("input", () => {
    taskWarning.classList.add("hidden");
  });

  sortSelect.addEventListener("change", () => {
    currentSort = sortSelect.value;
    renderTasks();
  });

  renderTasks();

 
  const linkForm = document.getElementById("linkForm");
  const linkNameInput = document.getElementById("linkNameInput");
  const linkUrlInput = document.getElementById("linkUrlInput");
  const linksContainer = document.getElementById("linksContainer");

  let links = loadLinks();

  function loadLinks() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.links));
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  }

  function saveLinks() {
    localStorage.setItem(STORAGE_KEYS.links, JSON.stringify(links));
  }

  function normalizeUrl(url) {
    const trimmed = url.trim();
    if (!trimmed) return "";
    if (!/^https?:\/\//i.test(trimmed)) {
      return `https://${trimmed}`;
    }
    return trimmed;
  }

  function renderLinks() {
    linksContainer.innerHTML = "";
    links.forEach((link) => {
      const a = document.createElement("a");
      a.className = "link-pill";
      a.href = link.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      const label = document.createElement("span");
      label.textContent = link.name;

      const removeBtn = document.createElement("button");
      removeBtn.className = "link-remove";
      removeBtn.type = "button";
      removeBtn.textContent = "✕";
      removeBtn.title = "Remove link";
      removeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        deleteLink(link.id);
      });

      a.appendChild(label);
      a.appendChild(removeBtn);
      linksContainer.appendChild(a);
    });
  }

  function addLink(name, url) {
    const trimmedName = name.trim();
    const finalUrl = normalizeUrl(url);
    if (!trimmedName || !finalUrl) return;

    links.push({
      id: Date.now().toString(),
      name: trimmedName,
      url: finalUrl,
    });
    saveLinks();
    renderLinks();
  }

  function deleteLink(id) {
    links = links.filter((l) => l.id !== id);
    saveLinks();
    renderLinks();
  }

  linkForm.addEventListener("submit", (e) => {
    e.preventDefault();
    addLink(linkNameInput.value, linkUrlInput.value);
    linkNameInput.value = "";
    linkUrlInput.value = "";
    linkNameInput.focus();
  });

  renderLinks();
});
