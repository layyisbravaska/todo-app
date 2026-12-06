import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const handleRetry = useCallback(() => {
    setRetryCount((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      setStatus("loading");
      setErrorMessage("");

      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=10",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Gagal memuat data (HTTP ${response.status})`);
        }

        const data = await response.json();
        setPosts(Array.isArray(data) ? data : []);
        setStatus("success");
      } catch (err) {
        if (err.name === "AbortError") return;
        setErrorMessage(
          err.message || "Terjadi kesalahan saat mengambil data.",
        );
        setStatus("error");
      }
    }

    loadPosts();
    return () => controller.abort();
  }, [retryCount]);

  return (
    <main className="app">
      <h1>Posts</h1>

      {status === "loading" && <p role="status">Memuat daftar post...</p>}

      {status === "error" && (
        <div role="alert">
          <p>{errorMessage}</p>
          <button type="button" onClick={handleRetry}>
            Coba Lagi
          </button>
        </div>
      )}

      {status === "success" && posts.length === 0 && (
        <p>Belum ada data post yang tersedia.</p>
      )}

      {status === "success" && posts.length > 0 && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <Link to={`/posts/${post.id}`}>{post.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default Posts;
