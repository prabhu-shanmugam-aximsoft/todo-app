
import { memo, useState } from "react";

const TodoItem = memo(function TodoItem({
    todo,
    onToggle,
    onEdit,
    onDelete,
}) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleSave = () => {
        const trimmedText = editText.trim();

        if (!trimmedText) return;

        onEdit(todo.id, trimmedText);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditText(todo.text);
        setIsEditing(false);
    };

    const handleKeyDown = (event) => {
        if (event.key === "Enter") {
            handleSave();
        }

        if (event.key === "Escape") {
            handleCancel();
        }
    };

    console.log("TodoItem rendered:", todo.id);

    return (
        <div className="todo-item">
            {isEditing ? (
                <div className="todo-edit-form">
                    <input
                        type="text"
                        value={editText}
                        onChange={(event) =>
                            setEditText(event.target.value)
                        }
                        className="todo-edit-input"
                        onKeyDown={handleKeyDown}
                        autoFocus
                    />
                    <div className="todo-edit-actions">
                        <button onClick={handleSave} className="todo-save-btn" >Save</button>
                        <button onClick={handleCancel} className="todo-cancel-btn">Cancel</button>
                    </div>

                </div>
            ) : (
                <>
                    <div className="todo-content">
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => onToggle(todo.id)}
                            aria-label={`Mark ${todo.text} as completed`}
                        />

                        <span className={todo.completed ? "completed" : ""}>
                            {todo.text}
                        </span>
                    </div>

                    <div className="todo-actions">
                        <button
                            onClick={() => setIsEditing(true)} aria-label={`Edit ${todo.text}`}
                        >
                            ✏️
                        </button>

                        <button onClick={() => onDelete(todo.id)} aria-label={`Delete ${todo.text}`} >
                            🗑️
                        </button>
                    </div>
                </>
            )}
        </div>
    );
});

export default TodoItem;
