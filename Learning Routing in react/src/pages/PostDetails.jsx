import { useParams, useNavigate } from "react-router-dom";
import posts from "../data";

export default function PostDetails() {
  const param = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id == param.id);
  if (!post) {
    return (
      <div style={{ textAlign: "center", marginTop: "60px", color: "#b91c1c" }}>
        Post not found
      </div>
    );
  }
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "60vh",
      }}
    >
      <div
        style={{
          background: "#f9fafb",
          borderRadius: "14px",
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          padding: "36px 32px",
          maxWidth: "420px",
          width: "100%",
        }}
      >
        <h1
          style={{ fontSize: "2rem", marginBottom: "18px", color: "#22223b" }}
        >
          {post.title}
        </h1>
        <p
          style={{ fontSize: "1.1rem", marginBottom: "32px", color: "#4b5563" }}
        >
          {post.content}
        </p>
        <button
          style={{
            background: "#64748b",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            padding: "10px 22px",
            fontSize: "1rem",
            cursor: "pointer",
          }}
          onClick={() => navigate(-1)}
        >
          go back
        </button>
      </div>
    </div>
  );
}
