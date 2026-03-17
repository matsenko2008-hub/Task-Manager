const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

// Ініціалізація масиву задач (з LocalStorage або пустий)
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Функція збереження в LocalStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Функція рендерингу задач
function renderTasks() {
    taskList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) {
            li.classList.add('completed');
        }

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="actions">
                <button class="complete-btn" onclick="toggleTask(${index})">
                    ${task.completed ? 'Відмінити' : 'Виконано'}
                </button>
                <button class="delete-btn" onclick="deleteTask(${index})">Видалити</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

// Функція додавання задачі
function addTask() {
    const text = taskInput.value.trim();

    if (text !== "") {
        const newTask = {
            text: text,
            completed: false
        };

        tasks.push(newTask);
        taskInput.value = ""; // Очищення поля
        
        saveTasks();
        renderTasks();
    }
}

// Функція перемикання стану виконання
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// Функція видалення задачі
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Слухачі подій
addTaskBtn.addEventListener('click', addTask);

// Додавання задачі по натисканню Enter
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});


renderTasks();