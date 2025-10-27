// Styles
import '../Styles/header.css'

import useTheme from '../Hooks/useTheme'

export default function Header() {

    const [isDarkMode, setIsDarkMode] = useTheme()


    const themeHandler = () => {
        document.body.classList.toggle('dark')
        setIsDarkMode(!isDarkMode)
        localStorage.setItem('isDarkMode', !isDarkMode)
    }

    return (
        <div className="header-container">
            <a className="header-text header-button" href='/' >WorldLens</a>
            <button className="color-mode header-button" onClick={themeHandler} >{isDarkMode ? '☼' : '☾'}</button>
        </div>
    )
}