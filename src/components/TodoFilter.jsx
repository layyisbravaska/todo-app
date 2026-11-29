function TodoFilter({ filter, setFilter }) {
  return (
    <div className="filter" role="group" aria-label="Filter kegiatan">
      <button
        type="button"
        className={filter === "all" ? "active" : ""}
        aria-pressed={filter === "all"}
        onClick={() => setFilter("all")}
      >
        Semua
      </button>

      <button
        type="button"
        className={filter === "active" ? "active" : ""}
        aria-pressed={filter === "active"}
        onClick={() => setFilter("active")}
      >
        Belum Selesai
      </button>

      <button
        type="button"
        className={filter === "completed" ? "active" : ""}
        aria-pressed={filter === "completed"}
        onClick={() => setFilter("completed")}
      >
        Selesai
      </button>
    </div>
  );
}

export default TodoFilter;
