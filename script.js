const addBtn = document.getElementById('btn-add');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

addBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim()
    //taskInput is the input box itself (<input id="task-input">).
    //taskText is the words typed inside that box (taskInput.value.trim()).

    if (taskText === '') {
        return; }
    
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "btn-delete";

    span.addEventListener('click', () => {
        span.classList.toggle('done');
    });

    deleteBtn.addEventListener('click', () => {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = '';


});