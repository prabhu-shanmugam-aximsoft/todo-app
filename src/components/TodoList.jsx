
import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onEdit, onDelete }) {
    if (todos.length === 0) {
        return (
            <div className="todo-empty">
                No tasks found.
            </div>
        );
    }

    return (
        <div className="todo-list">
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}

export default TodoList;
