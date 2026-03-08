class Task {
    constructor(description) {
        this.id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
        this.description = description;
        this.completed = false;
    }

    toggle() {
        this.completed = !this.completed;
    }
}

const tasks = [];

const input = document.querySelector('.inputfield');
const button = document.querySelector('.buttonfield');
const list = document.querySelector('.lists');

button.addEventListener('click', () => {
    const taskDescription = input.value.trim();
    if (!taskDescription) return;

    const t = new Task(taskDescription);
    tasks.push(t);

    const li = document.createElement('li');
    li.dataset.taskId = t.id;
    li.textContent = t.description;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'deletebutton';
    deleteBtn.textContent = 'Delete Task';
    li.appendChild(deleteBtn);

    list.appendChild(li);
    input.value = '';
});

list.addEventListener('click', (event) => {
    const deleteBtn = event.target.closest('.deletebutton');
    const li = event.target.closest('li');
    if (!li) return;

    if (deleteBtn) {
        li.remove();
        return;
    }

    const id = li.dataset.taskId;
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    task.toggle();
    li.classList.toggle('completed', task.completed);
});



