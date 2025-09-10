import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Register from "./components/Register";
import NotFound from "./components/NotFound";
import Header from "./components/Header";
import Product from "./components/Product";
import Detail from "./components/Detail";
import "./App.css";
import CustomLink from "./components/CustomLink";
import HomePage from "./components/HomePage";
import ListUser from "./components/ListUser";
import UserDetail from "./components/UserDetail";

export default function App() {
  const router = createBrowserRouter([
    { path: "/", element: <Home /> },
    { path: "/about", element: <About /> },
    { path: "/contact", element: <Contact /> },
    { path: "/login", element: <Login /> },
    { path: "/register", element: <Register /> },
    { path: "*", element: <NotFound /> },
    {
      path: "/",
      element: (
        <>
          <Header />
          <Home />
        </>
      ),
    },
    {
      path: "/product",
      element: (
        <>
          <Header />
          <Product />
        </>
      ),
    },
    {
      path: "/detail",
      element: (
        <>
          <Header />
          <Detail />
        </>
      ),
    },
    {
      path: "/",
      element: <CustomLink />,
    },
    {
      path: "/home-page",
      element: <HomePage />,
    },
    {
      path: "/",
      element: <ListUser />,
    },
    {
      path: "/user/:id",
      element: <UserDetail />,
    },
  ]);

  return <RouterProvider router={router} />;
}
