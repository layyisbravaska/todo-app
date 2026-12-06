import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [status, setStatus] = useState("loading"); // "loading" | "error" | "success"
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPostDetail() {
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

    fetchPostDetail();

    return () => {
      controller.abort();
    };
  }, [id]);

  return (
    <main className="app">
      <h1>Post Detail</h1>
      <p>ID: {id}</p>

      {status === "loading" && <p role="status">Memuat detail post...</p>}

      {status === "error" && (
        <div role="alert">
          <p>{errorMessage}</p>
        </div>
      )}

      {status === "success" && post && (
        <article>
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
