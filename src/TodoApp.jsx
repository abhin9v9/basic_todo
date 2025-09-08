import { useState, useEffect } from "react";

function TodoApp() {
    const [task,setTask]= useState("");
    const [todos,setTodos] = useState(() => {
        const savedTodos = localStorage.getItem("todos");
        return savedTodos ? JSON.parse(savedTodos) : [];
    });

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const addTask = () => {
        if(task.trim()) {
            setTodos([...todos, {id: Date.now(), text: task, completed: false}]);
            setTask("");
        }
    }

    const toggleComplete = (id) => {
        setTodos(todos.map(todo => todo.id === id ? {...todo, completed: !todo.completed} : todo));
    }

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    }

    return (
        <>
        <input value={task} onChange={(e) => setTask(e.target.value)}/>
        <button onClick={addTask}>Add Task</button>
        <ul>
            {todos.map((todo) => (
                <li key={todo.id} style={{textDecoration: todo.completed ? "line-through" : ""}}>
                    <input type="checkbox" checked={todo.completed} onChange={() => toggleComplete(todo.id)} />
                    {todo.text}
                    <button onClick={() => deleteTodo(todo.id)}>Delete</button>
                </li>
            ))}
        </ul>
        </>
    );
}

export default TodoApp;