import React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";


import App from "./src/Components/App";
import Home from "./src/Components/Home";
import CountryDetails from "./src/Components/CountryDetails";
import CountryError from "./src/Components/CountryError";


// Routes
const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                path: '/', element: <Home />
            },
            {
                path: '/:country', element: <CountryDetails />, errorElement: <CountryError />
            },
        ]
    }
])


createRoot(document.getElementById('root')).render(<RouterProvider router={router} />)