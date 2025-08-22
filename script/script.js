let tasks = [];

function addTask() {
    const taskInput = document.getElementById("taskInput").value.trim();
    const dateInput = document.getElementById("dateInput").value;

    if (taskInput === "" || dateInput === "") {
        alert("Please enter task and date!");
        return;
    }

    tasks.push({ task: taskInput, date: dateInput, status: "pending" });
    document.getElementById("taskInput").value = "";
    document.getElementById("dateInput").value = "";

    displayTasks();
}

function displayTasks(filteredTasks = tasks) {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    if (filteredTasks.length === 0) {
        taskList.innerHTML = `<tr><td colspan="4" style="text-align:center;">No task found</td></tr>`;
        return;
    }

    filteredTasks.forEach((t, index) => {
        taskList.innerHTML += `
      <tr>
        <td>${t.task}</td>
        <td>${t.date}</td>
        <td>${t.status}</td>
        <td>
          <button class="action-btn complete-btn" onclick="markComplete(${index})">Complete</button>
          <button class="action-btn delete-btn" onclick="deleteTask(${index})">Delete</button>
        </td>
      </tr>
    `;
    });
}

function filterTasks() {
    const status = document.getElementById("filterStatus").value;
    const search = document.getElementById("searchTask").value.toLowerCase();

    let filtered = tasks.filter(t =>
        (status === "all" || t.status === status) &&
        (t.task.toLowerCase().includes(search))
    );

    displayTasks(filtered);
}

function markComplete(index) {
    tasks[index].status = "completed";
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}

function deleteAll() {
    if (confirm("Are you sure you want to delete all tasks?")) {
        tasks = [];
        displayTasks();
    }
}
