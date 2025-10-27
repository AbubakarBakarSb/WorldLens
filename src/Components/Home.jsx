import { useMemo, useState } from 'react'


// Components
import CountryCard from './CountryCard'
import SearchFIlterContainer from './SearchFIlterContainer'


// Styles
import '../Styles/home.css'


// Data
import countriesData from '../Data/data.json'


export default function Home() {

    // Implement Search and Filter
    const [query, setQuery] = useState({
        search: '',
        region: '',
        subRegion: '',
        language: '',
        independence: '',
        timezone: ''
    })

    function filterCountriesByQuery(countriesData, query) {
        const search = (query.search || '').trim().toLowerCase()
        const region = (query.region || '')
        const subRegion = (query.subRegion || '')
        const language = (query.language || '')
        const timezone = (query.timezone || '')
        const independence = (query.independence || '')

        return countriesData.filter((country) => {
            const name = (country.name || '').toLowerCase()
            const countryRegion = country.region || ''
            const countrySubregion = country.subregion || ''
            const languages = country.languages?.map((l) => l.name) || []
            const timezones = country.timezones || []
            const independentStr = `${country.independent}`

            return (
                (name.includes(search))
                && (countryRegion.includes(region))
                && (countrySubregion.includes(subRegion))
                && (language === '' ? true : languages.some((ln) => ln.includes(language)))
                && (timezone === '' ? true : timezones.some((tz) => tz.includes(timezone)))
                && (independence === '' ? true : independentStr.includes(independence))
            )
        })
    }



    return (
        <>
            <SearchFIlterContainer query={query} setQuery={setQuery} />
            <div className='countries-container'>
                {useMemo(() => {
                    const filtered = filterCountriesByQuery(countriesData, query)
                    return filtered.map((country) => (
                        <CountryCard key={country.alpha3Code || country.name} countryData={country} />
                    ))
                }, [countriesData, query])}
            </div>
        </>
    )
}