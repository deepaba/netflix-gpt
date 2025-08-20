import React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from './Components/Login';
import Header from './Components/Header';
import './index.css';

const appRouter = createBrowserRouter([
 
  {
    path: "/",
    element: <Login/>
  },
  {
    path: "/login",
    element: <Login/>
  }
]);

const rootElement = createRoot(document.getElementById('root'));
rootElement.render(
  <RouterProvider router={appRouter} />
);