
// tasks is arr of task-objects
// currently task object is like this: 
// { taskName: mytask12,
//   completed : true/false,
// }

const tasks = []
let noTaskPrompt = "All Done!😎 but Feels kinda bored now!!"


renderTaskList(tasks);


function addNewTask() {
    // 1. take user input 
    const newTaskName = document.getElementById('task-input').value
    
    if (newTaskName !== '' ) {
        console.log("Adding new task:", newTaskName)
        // 2. store it in arr of tasks
        newTask = {
            "taskName" : newTaskName,
            "completed" : false,
        }
        tasks.push(newTask)

        // 3. Update list of tasks accordingly
        renderTaskList(tasks)
        
        // 4. set input space to blank
        document.getElementById('task-input').value = '';
    }
}

function renderTaskList(tasks) {
    let nTasks = tasks.length;
    console.log("Rendering nTasks:", nTasks);

    let todoAccumulator = ''
    let completedAccumulator = ''
    for (let i=0; i<nTasks; i++) {
        var task = tasks[i]
        console.log(task.completed)
        if (task.completed === false) {
            var taskRow =  `<li id=li-${i} data-index=${i}>
                            <div class="task-text-checkbox">
                            <input type="checkbox" class="task-checkbox" data-index=${i}> 
                            <div class='task-text' >${task.taskName}</div>
                            </div>
                            <div class='buttons-div'>
                            <button class="buttons edit-buttons" onClick=editTask(${i})>Edit</button>
                            <button class="buttons delete-buttons" onClick=delTask(${i})>Delete</button>
                            </div>
                            </li>`;
            todoAccumulator += taskRow
        }
        else {
            var completedTaskRow =  `
                            <li id=li-${i}>
                            <div class="task-text-checkbox">
                            <input type="checkbox" class="task-checkbox" checked data-index=${i}> 
                            <div class='task-text'><s>${task.taskName}</s> </div>
                            </div>
                            <div class='buttons-div'>
                            <button class="buttons delete-buttons" onClick=delTask(${i})>Delete</button>
                            </div>
                            </li>`;
            completedAccumulator += completedTaskRow
        }
    }
    
    if (todoAccumulator === '') {
        todoAccumulator += noTaskPrompt
    }


    document.getElementById("todo-tasks-list").innerHTML = todoAccumulator
    document.getElementById("completed-tasks-list").innerHTML = completedAccumulator

    // Attach event listener for checkboxes
    document.querySelectorAll('.task-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', toggleTaskCompletion);
    });
}

function toggleTaskCompletion(event) {
    console.log(typeof event)
    console.log(event)
    
    const checkbox = event.target;
    // const taskIndex = checkbox.getAttribute("data-index")
    const taskIndex = checkbox.dataset.index
    const task = tasks[taskIndex]
    console.log("Striking of task:", task.taskName)
    if (task.completed === true) {task.completed = false}
    else {task.completed = true}
    renderTaskList(tasks)
}


function editTask(taskIndex) {
    let task = tasks[taskIndex]
    console.log("task to be edited:", task.taskName)
    // take input 
    liEle = document.getElementById(`li-${taskIndex}`)
    liEle.innerHTML = `<input id="task-edit-input" type="text" value=${task.taskName}>
                        <button class="buttons" onclick="doneEditing(${taskIndex})">Done</button>`
    
}

function doneEditing(taskIndex) {
    const edit = document.getElementById("task-edit-input").value
    tasks[taskIndex].taskName = edit
    renderTaskList(tasks)
}

function delTask(taskIndex) {
    console.log("Deleting task:", tasks[taskIndex].taskName)
    tasks.splice(taskIndex, 1)
    console.log(tasks.length)
    renderTaskList(tasks)
}



// Adding the event listener after the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('task-input')
    taskInput.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            addNewTask()
        }
    })
})

