import { createBrowserRouter, createHashRouter } from "react-router-dom";

import App from "./App";
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";

import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/DashboardLayout";

import Dashboard from "./pages/DashBoard/DashBoard";
import ManageGroups from "./pages/manageGroups/manageGroups";

import { Courses, Shop } from "./pages/CoursesShop";

const createRouter = import.meta.env.BASE_URL === "/SquadUp/"
  ? createHashRouter
  : createBrowserRouter;

const router = createRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "signin",
        element: <SignIn />,
      },
      {
        path: "signup",
        element: <SignUp />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <DashboardLayout />,
            children: [
              {
                path: "dashboard",
                element: <Dashboard />,
              },
              {
                path: "groups",
                element: <ManageGroups />,
              },
              { path: "courses", element: <Courses /> },
              { path: "shop", element: <Shop /> },
              {
                path: "profile",
                element: <Profile />,
              },
            ],
          },
        ],
      },
    ],
  },
]);

export default router;
