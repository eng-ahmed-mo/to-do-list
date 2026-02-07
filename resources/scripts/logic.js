// ================== notyf ==================

const notyf = new Notyf({
    duration: 3000,
    position: {
        x: 'left',
        y: 'top'
    }
});


// ================== objects ==================

let task = {
    id: Date.now(),
    title: '',
    description: '',
    date: '',
    completed: false
}


// ================== toggle menu functions ==================

function toggleMenu(e, id) {
    e.stopPropagation();

    document.querySelectorAll('.menu-actions-btns').forEach(menu => {
        menu.classList.remove('active');
    });

    const task = document.querySelector(`li[data-id="${id}"]`);
    const menu = task.querySelector('.menu-actions-btns');

    menu.classList.toggle('active');
}

document.addEventListener('click', () => {
    document.querySelectorAll('.menu-actions-btns').forEach(menu => {
        menu.classList.remove('active');
    });
});



// =================== localStorage ===================

let arrTasks = JSON.parse(localStorage.getItem('arrTasks')) || [];

function saveTaskLocalStorage() {
    localStorage.setItem('arrTasks', JSON.stringify(arrTasks));
}


function menuActionsBtns() {
    MenuActionsBtns.classList.add('active');
}


// ================== form popup active/deactive function ==================

function formPopupActive() {
    formPopupSection.classList.add('active');
}

function formPopupDeactive() {
    formPopupSection.classList.remove('active');
    popupOverlaySection.classList.remove('active');
}


// ================== add task functions ==================

function UIformPopupAddTask() {
    formPopupActive();
    formTitleHeader.textContent = 'Add Task';
    addTaskBtn.classList.add('active');
    editTaskBtn.classList.remove('active');

    taskTitle.value = '';
    taskDescription.value = '';
    taskDate.value = '';
}

function formSubmitAddTask() {
    if (taskTitle.value === '' || taskDescription.value === '' || taskDate.value === '') {
        notyf.error('Please fill all the fields');
        return;
    } else if (taskDate.value < dateNow) {
        notyf.error('Task date is in the past');
        return;
    } else {
        task.id = Date.now();
        task.title = taskTitle.value;
        task.description = taskDescription.value;
        task.date = taskDate.value;

        arrTasks.push(task);
        saveTaskLocalStorage();
        formPopupDeactive();
        renderTasks();
        notyf.success('Task added successfully');
    }
}


// ================== edit task functions ==================

function UIformPopupEditTask(taskId) {
    formPopupActive();
    formTitleHeader.textContent = 'Edit Task';
    addTaskBtn.classList.remove('active');
    editTaskBtn.classList.add('active');
    editTaskBtn.setAttribute('onclick', `formSubmitEditTask(${taskId})`);

    arrTasks.forEach(task => {
        if (task.id === taskId) {
            taskTitle.value = task.title;
            taskDescription.value = task.description;
            taskDate.value = task.date;
        }
    })
}

function formSubmitEditTask(taskId) {

    if (taskTitle.value === '' || taskDescription.value === '' || taskDate.value === '') {
        notyf.error('Please fill all the fields');
        return;
    } else if (taskDate.value < dateNow) {
        notyf.error('Task date is in the past');
        return;
    } else {
        arrTasks.forEach(task => {
            if (task.id === taskId) {
                task.title = taskTitle.value;
                task.description = taskDescription.value;
                task.date = taskDate.value;
            }
        })

        formPopupDeactive();
        saveTaskLocalStorage();
        renderTasks();
        notyf.success('Task updated successfully');
    }
}


// ================== delete task functions ==================

function deleteTask(taskId) {
    arrTasks = arrTasks.filter(task => task.id !== taskId);
    saveTaskLocalStorage();
    renderTasks();
    notyf.success('Task deleted successfully');
    popupOverlaySection.classList.remove('active');
}


// ================== complete task functions ==================

function completedTask(taskId) {
    arrTasks.forEach(task => {
        if (task.id === taskId) {
            if (task.completed === true) {
                task.completed = false;
                notyf.success('Task uncompleted successfully');
            } else {
                task.completed = true;
                notyf.success('Task completed successfully');
            }
        }
    })
    saveTaskLocalStorage();
    renderTasks();
}


// ================== popup task functions ==================

function UIpopupTask(taskId) {
    popupOverlaySection.classList.add('active');

    arrTasks.forEach(task => {
        if (task.id === taskId) {
            taskPopup.querySelector('.popup-title').textContent = task.title;
            taskPopup.querySelector('.popup-description').textContent = task.description;
            taskPopup.querySelector('.popup-date').textContent = task.date;
            taskPopup.querySelector('.popup-status').textContent = task.completed ? 'Completed' : 'Pending';
            popupEditBtn.onclick = () => UIformPopupEditTask(taskId);
            popupDeleteBtn.onclick = () => deleteTask(taskId);
        }
    })
}
