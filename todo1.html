<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>To-Do List App</title>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; background: #f4f4f4; }
    h2 { text-align: center; }
    #todo-form { display: flex; gap: 10px; margin-bottom: 20px; }
    input { flex: 1; padding: 10px; font-size: 16px; }
    button { padding: 10px; font-size: 16px; cursor: pointer; }
    ul { list-style: none; padding: 0; }
    li { background: #fff; margin: 5px 0; padding: 10px; border-radius: 5px; 
         display: flex; justify-content: space-between; align-items: center; }
    li.completed { text-decoration: line-through; color: gray; }
    .actions button { margin-left: 5px; }
  </style>
</head>
<body>

  <h2>📝 To-Do List App</h2>

  <form id="todo-form">
    <input type="text" id="task-input" placeholder="Enter a task...">
    <button type="submit">Add</button>
  </form>

  <ul id="task-list"></ul>

  <script>
    const form = document.getElementById("todo-form");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    // Get tasks from localStorage
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Save tasks to localStorage
    function saveTasks() {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    // Render tasks
    function renderTasks() {
      taskList.innerHTML = "";
      tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
          <span>${task.text}</span>
          <div class="actions">
            <button onclick="toggleTask(${index})">✔</button>
            <button onclick="editTask(${index})">✎</button>
            <button onclick="deleteTask(${index})">🗑</button>
          </div>
        `;
        taskList.appendChild(li);
      });
    }

    // Add task
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = taskInput.value.trim();
      if (text) {
        tasks.push({ text, completed: false });
        taskInput.value = "";
        saveTasks();
        renderTasks();
      }
    });

    // Toggle complete
    function toggleTask(index) {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    }

    // Edit task
    function editTask(index) {
      const newText = prompt("Edit task:", tasks[index].text);
      if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        saveTasks();
        renderTasks();
      }
    }

    // Delete task
    function deleteTask(index) {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    }

    // Initial render
    renderTasks();
  </script>

</body>
</html>
