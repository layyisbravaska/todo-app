import { useParams } from "react-router-dom";

function PostDetail() {
  const { id } = useParams();

  return (
    <main className="app">
      <h1>Post Detail</h1>
      <p>ID: {id}</p>
    </main>
  );
}

export default PostDetail;
