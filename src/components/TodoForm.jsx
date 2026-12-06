import { useState } from "react";

function TodoForm({ addTodo }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();

    if (!trimmed) {
      setError("Kegiatan tidak boleh kosong.");
      return;
    }

    if (trimmed.length < 3) {
      setError("Kegiatan minimal 3 karakter.");
      return;
    }

    addTodo(trimmed);
    setText("");
    setError("");
  };

  return (
    <div className="form-wrapper">
      <form className="todo-form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="todo-input" className="sr-only">
          Kegiatan baru
        </label>
        <input
          id="todo-input"
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError("");
          }}
          placeholder="Tulis kegiatan..."
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? "todo-form-error" : undefined}
        />
        <button type="submit">Tambah</button>
      </form>

      {error && (
        <p id="todo-form-error" className="form-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default TodoForm;
