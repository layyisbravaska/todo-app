import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "error" | "success"
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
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

    fetchPosts();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <main className="app">
      <h1>Posts</h1>

      {status === "loading" && <p role="status">Memuat daftar post...</p>}

      {status === "error" && (
        <div role="alert">
          <p>{errorMessage}</p>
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
