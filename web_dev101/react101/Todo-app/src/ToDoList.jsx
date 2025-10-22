import './ToDoList.css'
import {useState} from 'react'


function ToDoList() {
    
    const [tasks, setTasks] = useState(["Eat", "Sleep", "Code", "Repeat",  "This is supposed to be a reallllly long task......"])
    // tasks is the var to store the tasks
    // setTasks is the function to update the value of tasks

    const [newTask, setNewTask] = useState("")
    // newTask is the var to capture the input from the user
    // setNewTask is the function to update the value of newTask
    // intial input is an empty string


    function handleInputChanges(event){
        // to update the task list based on any event.
        setNewTask(event.target.value)

    }

    function addTask(){
        // to add a new task to the list
        if (newTask.trim() !== "") {
            setTasks([...tasks, newTask]) 
            setNewTask("")
        }

    }


    function delTask(index){
        // to delete a task from the list
        const updatedTasks = tasks.filter((_, i) => i !== index)
        setTasks(updatedTasks)
    }

    function editTask(index) {
        const updatedTasks = tasks.slice()
        console.log(updatedTasks[index])
        // on clicking edit task -> a form should pop up in place of the task and on submit the task edited
        // task should be updated.
        updatedTasks[index] = <input 
        type="text" 
        className="todo-edit"
        value={updatedTasks[index]}
        onChange={console.log("editing....")}
        // react input field is controlled by the state newTask 
        // value of the input field is based on onChange event
        />
        setTasks(...updatedTasks)
    }



    return (
        <>
        <h1>ToDos...</h1>
        <div className="todo-container">

            {/* task input */}
            <input 
                type="text" 
                className="todo-input"
                placeholder='Enter new task...'
                value={newTask}
                onChange={handleInputChanges}
                // react input field is controlled by the state newTask 
                // value of the input field is based on onChange event
                />
            <button className='addTask-button' type='submit' onClick={addTask}>
                    Add
            </button>

            <ul className="todo-list">
                {/* Using map function is preferred over writing a for loop */}
                {tasks.map((task, index) =>
                    <li key={index} className='todo-item'>
                        <span className='todo-text'>{task}</span>
                        <button className='delTask-button' onClick={() => delTask(index)}>
                            Delete
                        </button>
                        <button className='editTask-button' type='submit' onClick={() => editTask(index)}>
                            Edit
                        </button>
                    </li>
                
                )}
            </ul>   

        </div>
        </>
    )
}

export default ToDoList

// todos:
// 1. Add a feature to edit the task
// 2. Add a feature to mark a task as completed and move it down.
// 3. Add feature to drag tasks up and down!