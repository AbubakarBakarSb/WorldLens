import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

import Header from "./Header.jsx";

// Styles
import '../Styles/app.css'
import { ThemeContext } from "../Contexts/ThemeContext.js";

export default function App() {

    // Check Dark Mode 
    const [isDarkMode, setIsDarkMode] = useState(() => JSON.parse(localStorage.getItem('isDarkMode')) ?? false)

    // Apply body class when it changes
    useEffect(() => {
        document.body.classList.toggle('dark', isDarkMode)
        localStorage.setItem('isDarkMode', JSON.stringify(isDarkMode))
    }, [isDarkMode])

    return (
        <ThemeContext.Provider value={[isDarkMode, setIsDarkMode]}>
            <Header />
            <Outlet />
        </ThemeContext.Provider>
    )
}