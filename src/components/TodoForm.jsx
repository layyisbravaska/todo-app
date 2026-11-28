function TodoForm({ input, setInput, addTodo }) {
  const handleSubmit = (e) => {
    e.preventDefault();

    if (input.trim() === "") return;

    addTodo(input);
    setInput("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label htmlFor="todo-input" className="sr-only">
        Kegiatan baru
      </label>
      <input
        id="todo-input"
        type="text"
        placeholder="Tambahkan kegiatan..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button type="submit">Tambah</button>
    </form>
  );
}

export default TodoForm;
