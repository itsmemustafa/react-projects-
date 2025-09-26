import { Link } from "react-router-dom";
import posts from "../data";

export default function Blog() {
  const postsDetails = posts.map((p) => {
    return (
      <div className="post-card" key={p.id}>
        <Link to={`/blog/${p.id}`}>{p.title}</Link>
        <h4>{p.content}</h4>
      </div>
    );
  });
  return <div className="app-container">{postsDetails}</div>;
}
