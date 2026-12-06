import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const handleRetry = useCallback(() => {
    setRetryCount((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDetail() {
      setStatus("loading");
      setErrorMessage("");
      setPost(null);

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? `Post dengan ID "${id}" tidak ditemukan.`
              : `Gagal memuat detail post (HTTP ${response.status})`,
          );
        }

        const data = await response.json();
        setPost(data);
        setStatus("success");
      } catch (err) {
        if (err.name === "AbortError") return;
        setErrorMessage(
          err.message || "Terjadi kesalahan saat memuat detail post.",
        );
        setStatus("error");
      }
    }

    loadDetail();
    return () => controller.abort();
  }, [id, retryCount]);

  return (
    <main className="app">
      <h1>Post Detail</h1>

      {status === "loading" && <p role="status">Memuat detail post...</p>}

      {status === "error" && (
        <div role="alert">
          <p>{errorMessage}</p>
          <button type="button" onClick={handleRetry}>
            Coba Lagi
          </button>
        </div>
      )}

      {status === "success" && post && (
        <article>
          <p>ID: {post.id}</p>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </article>
      )}

      <p>
        <Link to="/posts">Kembali ke daftar Posts</Link>
      </p>
    </main>
  );
}

export default PostDetail;
