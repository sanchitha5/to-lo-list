document.getElementById('to-do-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const taskInput = document.getElementById('task-input');
    const task = taskInput.value;
    if (task.trim()) {
        addTask(task);
        taskInput.value = '';
    }
});

function addTask(task) {
    const taskList = document.getElementById('task-list');
    const li = document.createElement('li');
    li.innerHTML = `
        ${task} 
        <button onclick="removeTask(this)">Delete</button>
    `;
    taskList.appendChild(li);
}

function removeTask(button) {
    const li = button.parentElement;
    li.remove();
}
