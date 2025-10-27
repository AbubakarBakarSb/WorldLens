import { useRouteError, Link } from "react-router-dom"

// Styles
import '../Styles/country-error.css'


export default function CountryError() {
    const error = useRouteError()
    return (
        <div className="error-container">
            <h1 className="error-h1">Something went wrong 😢</h1>
            <p className="error-p">{error?.message ?? 'Country Not Found!'}</p>
            <Link className="error-button" to="/">Go to Home</Link>
        </div>
    )
}