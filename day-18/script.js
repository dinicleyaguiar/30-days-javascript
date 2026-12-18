document.getElementById('taskForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();
    if (taskText !== '') {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.innerHTML = `
            ${taskText}
            <button onclick="removeTask(this)">Remover</button>
        `;
        document.getElementById('taskList').appendChild(li);
        input.value = '';
    }
});

function removeTask(button) {
    const li = button.parentElement;
    li.remove();
}