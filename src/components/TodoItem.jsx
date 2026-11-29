import { useState } from "react";

function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (editText.trim() === "") return;

    editTodo(todo.id, editText);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <li className={todo.completed ? "completed" : ""}>
      {isEditing ? (
        <div className="edit-area">
          <label htmlFor={`edit-${todo.id}`} className="sr-only">
            Edit kegiatan
          </label>
          <input
            id={`edit-${todo.id}`}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            autoFocus
          />

          <button onClick={handleEdit}>Simpan</button>
          <button onClick={handleCancel}>Batal</button>
        </div>
      ) : (
        <>
          <label className="todo-label">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            <span>{todo.text}</span>
          </label>

          <div className="actions">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              aria-label={`Edit: ${todo.text}`}
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => deleteTodo(todo.id)}
              aria-label={`Hapus: ${todo.text}`}
            >
              Hapus
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
