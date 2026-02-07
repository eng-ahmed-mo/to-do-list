// ================== elements DOM ==================
let taskTitle = document.querySelector('.task-title');
let taskDescription = document.querySelector('.task-description');
let taskDate = document.querySelector('.task-date');
let addTaskBtn = document.querySelector('.add-task-btn');
let editTaskBtn = document.querySelector('.edit-task-btn');
let closeFormPopupBtn = document.querySelector('.close-form-popup');
let formPopup = document.querySelector('.form-popup');
let formTitleHeader = document.querySelector('.form-popup-title');
let formPopupSection = document.querySelector('.form-popup-section');
let today = document.querySelector('.today');
let upcoming = document.querySelector('.upcoming');
let completed = document.querySelector('.completed');
let tasksListSection = document.querySelector('.tasks-list');
let MenuActionsBtns = document.querySelector('.menu-actions-btns');
let popupOverlaySection = document.querySelector('.popup-overlay-section');
let taskPopup = document.querySelector('.task-popup');
let popupEditBtn = taskPopup.querySelector('.popup-edit-btn');
let popupDeleteBtn = taskPopup.querySelector('.popup-delete-btn');


// ================== render tasks ==================

let dateNow = new Date().toISOString().split('T')[0];
let tasksList = []

function renderTasks() {
    if (today) {
        tasksList = arrTasks.filter(task => task.date <= dateNow && !task.completed);
    } else if (upcoming) {
        tasksList = arrTasks.filter(task => task.date > dateNow && !task.completed);
    } else if (completed) {
        tasksList = arrTasks.filter(task => task.completed);
    }


    tasksListSection.innerHTML = '';
    tasksList.forEach(task => {
        tasksListSection.innerHTML += `
        <li class="task glass flex-between" data-id="${task.id}">
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} onchange="completedTask(${task.id})">
                <div class="task-content" onclick="UIpopupTask(${task.id})">
                    <h2 class="clamp-1">${task.title}</h2>
                    <p class="clamp-1">${task.description}</p>
                </div>
                <div class="task-actions-desktop">
                    <button class="delete-task-btn glass" onclick="deleteTask(${task.id})">Delete</button>
                    <button class="edit-task-btn glass" onclick="UIformPopupEditTask(${task.id})">Edit</button>
                </div>
                <button class="menu-icon" onclick="toggleMenu(event, ${task.id})">
                    <img src="https://img.icons8.com/?size=100&id=12620&format=png&color=000000" alt="icon actions">
                </button>

                <div class="menu-actions-btns glass">
                    <button class="delete-task-btn glass" onclick="deleteTask(${task.id})">Delete</button>
                    <button class="edit-task-btn glass" onclick="UIformPopupEditTask(${task.id})">Edit</button>
                </div>
            </li>
        `;
    })
}


window.addEventListener("load", () => {
    renderTasks();
    setInterval(renderTasks, 60000);
});

