import { RouterProvider, createBrowserRouter } from "react-router-dom";

import AppLayout from "./pages/AppLayout";
import ErrorLayout from "./pages/ErrorLayout";
import AboutmePage from "./pages/AboutmePage";
import HobbiesPage from "./pages/HobbiesPage";
import ProjectsPage from "./pages/ProjectsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorLayout />,
    children: [
      { index: true, element: <AboutmePage /> },
      { path: "hobbies", element: <HobbiesPage /> },
      { path: "projects", element: <ProjectsPage /> },
    ],
  },
]);

export const Router = () => {
  return <RouterProvider router={router} />;
};
