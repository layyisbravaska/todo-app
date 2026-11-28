function TodoFilter({ filter, setFilter }) {
  return (
    <div className="filter">
      <button
        className={filter === "all" ? "active" : ""}
        onClick={() => setFilter("all")}
      >
        Semua
      </button>

      <button
        className={filter === "active" ? "active" : ""}
        onClick={() => setFilter("active")}
      >
        Belum Selesai
      </button>

      <button
        className={filter === "completed" ? "active" : ""}
        onClick={() => setFilter("completed")}
      >
        Selesai
      </button>
    </div>
  );
}

export default TodoFilter;
