import { createBrowserRouter } from "react-router-dom";
import Contact from "@pages/contact/Contact";
import Home from "@pages/Home";
import InstructionDetail from "@pages/InstructionDetail";
import Instructions from "@pages/Instructions";
import MainLayout from "@components/layouts/MainLayout";
import Products from "@pages/Products";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "contact", element: <Contact /> },
      { path: "instructions", element: <Instructions /> },
      { path: "instructions/:id", element: <InstructionDetail /> },
      { path: "products", element: <Products /> },
    ],
  },
]);
