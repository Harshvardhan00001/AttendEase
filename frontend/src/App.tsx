import { Home } from "./components/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import User from "./Dashboard/User";
import Teacher from "./Dashboard/Teacher";
import DemoCredentials from "./components/DemoCredentials";
import InteractiveGridDemo from "./components/ui/demo";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/student-dashboard",
    element: <User />,
  },
  {
    path: "/teacher-dashboard",
    element: <Teacher />,
  },
  {
    path: "/demo",
    element: <DemoCredentials />,
  },
  {
    path: "/grid-demo",
    element: <InteractiveGridDemo />,
  },
]);

export const App = () => {
  return (
    <div className="min-h-screen bg-white">
      <RouterProvider router={router} />
    </div>
  );
};

export default App;
