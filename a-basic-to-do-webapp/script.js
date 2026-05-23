let todos = [];

document.getElementById('addTodoBtn').addEventListener('click', addTodo);
document.getElementById('todoInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

function addTodo() {
    const inputEl = document.getElementById('todoInput');
    const text = inputEl.value.trim();
    if (!text) return;

    const timeString = new Date().toLocaleString([], {hour: '2-digit', minute:'2-digit', month:'short', day:'numeric'});
    
    const task = {
        id: Date.now(),
        text: text,
        completed: false,
        created: timeString,
        completedAt: null
    };

    todos.push(task);
    inputEl.value = '';
    render();
}

function toggleTask(id) {
    todos = todos.map(t => {
        if (t.id === id) {
            const currentStatus = !t.completed;
            return {
                ...t,
                completed: currentStatus,
                completedAt: currentStatus ? new Date().toLocaleString([], {hour: '2-digit', minute:'2-digit', month:'short', day:'numeric'}) : null
            };
        }
        return t;
    });
    render();
}

function editTask(id) {
    const task = todos.find(t => t.id === id);
    if (!task) return;
    
    const newText = prompt("Revise your task description:", task.text);
    if (newText && newText.trim() !== "") {
        task.text = newText.trim();
        render();
    }
}

function deleteTask(id) {
    todos = todos.filter(t => t.id !== id);
    render();
}

function render() {
    const pendingList = document.getElementById('pendingList');
    const completedList = document.getElementById('completedList');
    
    pendingList.innerHTML = '';
    completedList.innerHTML = '';
    
    let pendingCount = 0;
    let completedCount = 0;

    todos.forEach(task => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        
        li.innerHTML = `
            <div class="todo-main">
                <span class="todo-text">${task.text}</span>
                <div class="todo-actions">
                    <button class="btn-complete" onclick="toggleTask(${task.id})">${task.completed ? 'Undo' : 'Done'}</button>
                    ${!task.completed ? `<button class="btn-edit" onclick="editTask(${task.id})">Edit</button>` : ''}
                    <button class="btn-delete" onclick="deleteTask(${task.id})">Remove</button>
                </div>
            </div>
            <div class="timestamp">Created: ${task.created}${task.completedAt ? ` | Completed: ${task.completedAt}` : ''}</div>
        `;

        if (task.completed) {
            completedList.appendChild(li);
            completedCount++;
        } else {
            pendingList.appendChild(li);
            pendingCount++;
        }
    });

    document.getElementById('pendingCount').innerText = pendingCount;
    document.getElementById('completedCount').innerText = completedCount;
}
