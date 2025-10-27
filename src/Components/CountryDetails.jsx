import { useEffect, useState } from "react"
import { Link, useLocation, useParams, useNavigate } from "react-router-dom"

// Styles
import '../Styles/country-details.css'

// Data
import countriesData from '../Data/data.json'
import CountryError from "./CountryError";


export default function CountryDetails() {

    // Fetch country data either if user clicked a card (via location.state) or navigated directly (via params)
    const location = useLocation();
    const params = useParams();
    const navigate = useNavigate();

    const countryFromState = location.state?.[0]
    const countryFromData = countriesData.find((c) => c.name?.toLowerCase() === params?.country?.toLowerCase())
    const country = countryFromState ?? countryFromData

    // Check if the image is loaded to implement shimmer effect
    const [isImgLoaded, setIsImgLoaded] = useState(false)

    // Scroll to top when params change
    useEffect(() => {
        window.scroll(0, 0)
    }, [params])


    // If the country wasn't found, render the shared error component
    if (!country) {
        return <CountryError />
    }

    return (
        <div className="country-details-contianer">

            {/* Back Button */}
            <button className="back-button" onClick={() => navigate(-1)}>Back</button>

            {/* When image will be loaded, the shimmer effect will be removed */}
            <img
                src={country.flags?.svg}
                alt={`${country.name} flag`}
                className={`country-details-flag ${isImgLoaded ? 'no-shimmer' : ' shimmer'}`}
                onLoad={() => { setIsImgLoaded(true) }}
            />

            <div className="country-text-details">

                {/* Show data only when it exists */}
                {country.name && <div>Name: <span>{country.name}</span></div>}
                {country.nativeName && <div>Native name: <span>{country.nativeName}</span></div>}
                {country.region && <div>Region: <span>{country.region}</span></div>}
                {country.subregion && <div>Sub-region: <span>{country.subregion}</span></div>}
                {country.area && <div>Area: <span>{country.area}</span></div>}
                {country.population && <div>Population: <span>{country.population}</span></div>}
                {country.demonym && <div>Demonym: <span>{country.demonym}</span></div>}
                {[country.independent] && <div>Is Independent? <span>{`${country.independent}`}</span></div>}
                {country.languages && <div>Languages: <span>{country.languages.map((language) => language.name).join(', ')}</span></div>}
                {country.alpha2Code && <div>Alpha 2 code: <span>{country.alpha2Code}</span></div>}
                {country.alpha3Code && <div>Alpha 3 code: <span>{country.alpha3Code}</span></div>}
                {country.altSpellings && <div>Alternate spellings: <span>{country.altSpellings.map((altSpelling) => altSpelling).join(', ')}</span></div>}
                {country.callingCodes && <div>Calling codes: <span>{country.callingCodes.map((callingCode) => callingCode).join(', ')}</span></div>}
                {country.capital && <div>Capital: <span>{country.capital}</span></div>}
                {country.cioc && <div>CIOS: <span>{country.cioc}</span></div>}
                {country.currencies && <div>Currencies: <span>{country.currencies.map((currency) => currency.name).join(', ')}</span></div>}
                {country.gini && <div>GINI: <span>{country.gini}</span></div>}
                {country.numericCode && <div>Numeric code: <span>{country.numericCode}</span></div>}
                {country.regionalBlocs && <div>Regional blocs: <span>{country.regionalBlocs.map((regionalBloc) => regionalBloc.acronym).join(', ')}</span></div>}
                {country.timezones && <div>Time zones: <span>{country.timezones.map((timezone) => timezone).join(', ')}</span></div>}
                {country.topLevelDomain && <div>Top level domain: <span>{country.topLevelDomain.map((topLevelDomain) => topLevelDomain).join(', ')}</span></div>}
                {country.translations && <div>Translations: <span>{Object.entries(country.translations).map((translation) => translation[1]).join(', ')}</span></div>}

                {/* Create a button for each border country to navigate to that country's page */}
                {country.borders && (
                    <div className="border-container-text">
                        Borders:
                        <span className="borders-container">
                            {country.borders.map((border) => {
                                const borderCountry = countriesData.find((c) => c.alpha3Code === border)
                                return borderCountry ? (
                                    <Link key={border} className="border-country-button" to={`/${borderCountry.name}`} state={[borderCountry]}>
                                        {borderCountry.name}
                                    </Link>
                                ) : null
                            })}
                        </span>
                    </div>
                )}

            </div>

        </div>
    )
}