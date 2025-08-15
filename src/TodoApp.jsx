import { useState } from "react";

function TodoApp() {
    const [task,setTask]= useState("");
    const [todos,setTodos] = useState([]);

    const addTask = () => {
        if(task.trim()) {
            setTodos([...todos, task]);
            setTask("");
        }
    }

    return (
        <>
        <input value={task} onChange={(e) => setTask(e.target.value)}/>
        <button onClick={addTask}>Add Task</button>
        <ul>
            {todos.map((t,i) => (
                <li key={i}>{t}</li>
            ))}
        </ul>
        </>
    );
}

export default TodoApp;