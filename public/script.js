// === BASE URL ===
const API_BASE = "http://localhost:5000/api";

// Get the current auth token
function getToken() {
  return localStorage.getItem("token");
}

// === UI SECTION TOGGLES ===
function showLogin() {
  document.getElementById("loginSection").classList.add("active");
  document.getElementById("registerSection").classList.remove("active");
  document.getElementById("tasksSection").classList.remove("active");
}

function showRegister() {
  console.clear(); // Clear previous logs
  console.log('Showing register section...');
  
  const loginSection = document.getElementById("loginSection");
  const registerSection = document.getElementById("registerSection");
  const tasksSection = document.getElementById("tasksSection");
  
  console.log('Current sections state:', {
    loginVisible: loginSection.classList.contains('active'),
    registerVisible: registerSection.classList.contains('active'),
    tasksVisible: tasksSection.classList.contains('active')
  });

  loginSection.classList.remove("active");
  registerSection.classList.add("active");
  tasksSection.classList.remove("active");
  
  console.log('Sections state after toggle:', {
    loginVisible: loginSection.classList.contains('active'),
    registerVisible: registerSection.classList.contains('active'),
    tasksVisible: tasksSection.classList.contains('active')
  });
}

function showTasks() {
  document.getElementById("loginSection").classList.remove("active");
  document.getElementById("registerSection").classList.remove("active");
  document.getElementById("tasksSection").classList.add("active");
  loadTasks();  // Load tasks when showing tasks section
}

// === REGISTER FUNCTION ===
async function register() {
  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value.trim();

  if (!name || !email || !password) {
    alert("Please fill all fields!");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/users/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Registration failed!");
      return;
    }

    localStorage.setItem("token", data.token);
    showTasks();  // Show tasks section after successful registration
  } catch (err) {
    console.error(err);
    alert("Server error, please try again later.");
  }
}

// === LOGIN FUNCTION ===
async function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) {
    alert("Please fill all fields!");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Invalid credentials!");
      return;
    }

    localStorage.setItem("token", data.token);
    showTasks();
  } catch (err) {
    console.error(err);
    alert("Server error, please try again later.");
  }
}

// === TASK FUNCTIONS ===
const TASK_API = `${API_BASE}/tasks`;

// Task organization state
let currentSort = {
  field: 'createdAt',
  order: 'desc'
};

let currentFilters = {
  status: '',
  priority: ''
};

function toggleSortOrder() {
  const btn = document.getElementById('sortOrder');
  const icon = btn.querySelector('.sort-icon');
  currentSort.order = currentSort.order === 'asc' ? 'desc' : 'asc';
  icon.classList.toggle('desc', currentSort.order === 'desc');
  applySort();
}

function applySort() {
  currentSort.field = document.getElementById('sortBy').value;
  loadTasks();
}

function applyFilters() {
  currentFilters.status = document.getElementById('statusFilter').value;
  currentFilters.priority = document.getElementById('priorityFilter').value;
  loadTasks();
}

async function loadTasks() {
  const token = getToken();
  if (!token) {
    showLogin();
    return;
  }

  try {
    // Build query parameters
    const params = new URLSearchParams();
    params.append('sortBy', currentSort.field);
    params.append('order', currentSort.order);
    if (currentFilters.status) params.append('status', currentFilters.status);
    if (currentFilters.priority) params.append('priority', currentFilters.priority);

    const res = await fetch(`${TASK_API}?${params.toString()}`, {
      headers: { 
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
    });

    if (!res.ok) {
      if (res.status === 401) {
        localStorage.removeItem("token");
        showLogin();
        return;
      }
      throw new Error("Failed to load tasks");
    }

    const data = await res.json();
    const tasks = data.tasks || data; // Handle both paginated and regular response
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    if (!tasks || tasks.length === 0) {
      taskList.innerHTML = "<li class='no-tasks'>No tasks yet. Add one above!</li>";
      return;
    }

    tasks.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = t.title;

      const btn = document.createElement("button");
      btn.textContent = "Delete";
      btn.onclick = () => deleteTask(t._id);

      li.appendChild(btn);
      taskList.appendChild(li);
    });
  } catch (err) {
    console.error('Error loading tasks:', err);
    alert('Failed to load tasks. Please try again.');
  }
}

async function addTask() {
  const token = getToken();
  if (!token) {
    showLogin();
    return;
  }

  const taskInput = document.getElementById("taskInput");
  const title = taskInput.value.trim();
  if (!title) return alert("Enter a task!");

  try {
    const res = await fetch(TASK_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ 
        title,
        status: 'pending',
        priority: 'medium'
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      if (res.status === 401) {
        localStorage.removeItem("token");
        showLogin();
        return;
      }
      console.error('Failed to add task:', data);
      throw new Error(data.message || "Failed to add task");
    }

    taskInput.value = "";
    loadTasks();
  } catch (err) {
    console.error('Error adding task:', err);
    alert('Failed to add task. Please try again.');
  }
}

async function deleteTask(id) {
  const token = getToken();
  if (!token) {
    showLogin();
    return;
  }

  try {
    const res = await fetch(`${TASK_API}/${id}`, {
      method: "DELETE",
      headers: { 
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
    });

    const data = await res.json();

    if (!res.ok) {
      if (res.status === 401) {
        localStorage.removeItem("token");
        showLogin();
        return;
      }
      console.error('Failed to delete task:', data);
      throw new Error(data.message || "Failed to delete task");
    }

    loadTasks();
  } catch (err) {
    console.error('Error deleting task:', err);
    alert('Failed to delete task. Please try again.');
  }
}

function logout() {
  localStorage.removeItem("token");
  showLogin();
}

// === INIT APP ===
document.addEventListener("DOMContentLoaded", () => {
  console.log('App initializing...');
  
  // Make sure all sections start hidden
  document.getElementById("loginSection").classList.remove("active");
  document.getElementById("registerSection").classList.remove("active");
  document.getElementById("tasksSection").classList.remove("active");
  
  // Check if user is logged in
  if (getToken()) {
    console.log('Token found, showing tasks');
    showTasks();
  } else {
    console.log('No token found, showing login');
    showLogin();
  }
});
