document.getElementById('addButton').addEventListener('click', addTaskHandler);
document.getElementById('downloadButton').addEventListener('click', downloadTasks);
window.onload = loadTasks;

function addTaskHandler() {
    const taskInput = document.getElementById('taskInput');
    const dateInput = document.getElementById('taskDateInput');
    const timeInput = document.getElementById('taskTimeInput');
    const amPmInput = document.getElementById('taskAmPmInput');

    const taskText = taskInput.value.trim();
    const date = dateInput.value;
    const time = timeInput.value;
    const ampm = amPmInput.value;

    if (!taskText || !date || !time) {
        alert("Please fill all fields");
        return;
    }

    let [hours, minutes] = time.split(":");
    hours = parseInt(hours);

    if (ampm === "PM" && hours < 12) hours += 12;
    if (ampm === "AM" && hours === 12) hours = 0;

    const formattedTime = `${String(hours).padStart(2, '0')}:${minutes}`;
    const scheduledTime = `${date} ${formattedTime} ${ampm}`;

    addTask(taskText, scheduledTime);
    saveTasks();

    taskInput.value = '';
    dateInput.value = '';
    timeInput.value = '';
    amPmInput.value = 'AM';
}

function addTask(text, scheduledTime, dateAdded = new Date().toLocaleString(), completed = false) {
    const taskList = document.getElementById('taskList');
    const tr = document.createElement('tr');

    if (completed) tr.classList.add('completed');

    tr.innerHTML = `
        <td>${text}</td>
        <td>${scheduledTime}</td>
        <td>${dateAdded}</td>
        <td>
            <button class="completeBtn">Complete</button>
            <button class="deleteBtn">Delete</button>
        </td>
    `;

    tr.querySelector('.completeBtn').addEventListener('click', () => {
        tr.classList.toggle('completed');
        saveTasks();
    });

    tr.querySelector('.deleteBtn').addEventListener('click', () => {
        tr.remove();
        saveTasks();
    });

    taskList.appendChild(tr);
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll('#taskList tr').forEach(row => {
        tasks.push({
            text: row.cells[0].textContent,
            scheduledTime: row.cells[1].textContent,
            dateAdded: row.cells[2].textContent,
            completed: row.classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => {
        addTask(task.text, task.scheduledTime, task.dateAdded, task.completed);
    });
}

function downloadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    let content = "Task\tScheduled Time\tDate Added\n";

    tasks.forEach(task => {
        content += `${task.text}\t${task.scheduledTime}\t${task.dateAdded}\n`;
    });

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = "tasks.txt";
    a.click();

    URL.revokeObjectURL(url);
}
