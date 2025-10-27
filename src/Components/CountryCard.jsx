import { Link } from "react-router-dom";
import { useState } from "react";


// Styles
import '../Styles/country-card.css'
import '../Styles/shimmer.css'


export default function CountryCard({ countryData }) {

    // Check if the image is loaded to implement shimmer effect
    const [isImgLoaded, setIsImgLoaded] = useState(false)


    return (
        <Link className="country-card" to={`/${countryData.name}`} state={[countryData]}>
            {/* When image will be loaded the shimmer class will be removed */}
            <img
                src={countryData.flags.svg}
                alt={`${countryData.name} flag`}
                className={`country-flag ${isImgLoaded ? '' : 'shimmer'}`}
                onLoad={() => { setIsImgLoaded(true) }}
            />

            <div className="country-card-name">{countryData.name}</div>
        </Link>
    )
}