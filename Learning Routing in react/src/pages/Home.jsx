import { Link, Outlet } from "react-router-dom";
export default function Home() {
  return (
    <div className="app-container">
      <h1>welcome to my app </h1>
      <Link to="/blog">My blog</Link>
      <Outlet />
    </div>
  );
}
