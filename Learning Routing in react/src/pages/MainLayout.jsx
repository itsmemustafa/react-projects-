
import { Outlet, Link } from "react-router-dom";

const MainLayout = () => (
  <>
    <nav>
      <Link to="/">Home</Link> | 
      <Link to="/blog">Blog</Link> | 
      <Link to="/about">About</Link>
    </nav>
    <hr />
    <Outlet /> 
    <footer>© 2025 Blog App</footer>
  </>
);

export default MainLayout;
