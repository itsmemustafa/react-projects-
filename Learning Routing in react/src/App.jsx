import { createBrowserRouter, RouterProvider } from "react-router-dom";

import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import PostDetails from "./pages/PostDetails";
import MainLayout from "./pages/MainLayout";
import './App.css'
function App() {
  
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
     {index:true,element:<Home/>},
      { path: "/about", element: <About /> },
      { path: "/blog", element: <Blog /> },
      { path: "/blog/:id", element: <PostDetails /> },
    ],
  },
]);

  return (<><RouterProvider router={router} /></>)
}

export default App;
