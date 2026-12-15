
import { useState } from "react";

function TodoForm({ onAddTodo }) {
    const [inputValue, setInputValue] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();

        const trimmedValue = inputValue.trim();

        if (!trimmedValue) {
            return;
        }

        onAddTodo(trimmedValue);
        setInputValue("");
    };

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="What needs to be done?"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
            />

            <button className="add-button" type="submit" disabled={!inputValue.trim()}>
                + Add Task
            </button>
        </form>
    );
}

export default TodoForm;
