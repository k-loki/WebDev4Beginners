

export default function Todos() {

    const todos = ['Task 1', 'Task 2', 'Task 3']





    
    
    return (
        <ul>
        
        <input type="text" placeholder="Add a task" />
        <button>Add</button>

        {todos.map((todo, index) => (
            <li key={index}>{todo}

        <button>Edit</button>
        <button>Delete</button>

        </li>
        ))}

        </ul>
    )
}