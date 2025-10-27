import { useEffect, useRef, useState } from 'react'


// Styles
import '../Styles/filter-menu.css'


// Data
import countriesData from '../Data/organizedCountriesData.js'



export default function FilterMenu({ query, setQuery }) {

    const [isOpened, setIsOpened] = useState(false)

    // Close filter menu when clicked outside it
    const filterContainerRef = useRef()
    useEffect(() => {
        function handleOutsideClick(e) {
            if (!filterContainerRef.current?.contains(e.target)) {
                setIsOpened(false)
            }
        }
        document.addEventListener('mousedown', handleOutsideClick)
        return () => { document.removeEventListener('mousedown', handleOutsideClick) }
    }, [filterContainerRef])


    return (
        <div className="filter-container filter" ref={filterContainerRef}>
            <div className="filter-button filter" onClick={() => setIsOpened(!isOpened)}>Filter Countries {!isOpened ? ' ▾' : ' ▴'} </div>
            <div className={`filter-list filter ${isOpened ? " opened" : " closed"}`}>


                <select className="filter-by-region" onChange={(e) => { setQuery({ ...query, region: e.target.value }) }}>
                    <option value="" hidden>By Region</option>
                    <option value="">All regions</option>
                    <option value="Africa">Africa</option>
                    <option value="Americas">Americas</option>
                    <option value="Asia">Asia</option>
                    <option value="Europe">Europe</option>
                    <option value="Oceania">Oceania</option>
                    <option value="Polar">Polar</option>
                </select>


                <select className="filter-by-subregion" onChange={(e) => { setQuery({ ...query, subRegion: e.target.value }) }}>
                    <option value="" hidden>By Sub-region</option>
                    <option value="" >All Sub-regions</option>
                    {countriesData.getAllSubRegions().map((subregion, index) => <option key={index} value={subregion}>{subregion}</option>)}
                </select>


                <select className="filter-by-language" onChange={(e) => { setQuery({ ...query, language: e.target.value }) }}>
                    <option value="" hidden>By Language</option>
                    <option value="" >All languages</option>
                    {countriesData.getAllLanguages().map((language, index) => <option key={index} value={language}>{language}</option>)}
                </select>


                <select className="filter-by-independence" onChange={(e) => { setQuery({ ...query, independence: e.target.value }) }}>
                    <option value="" hidden>By Independence</option>
                    <option value="" >Both </option>
                    <option value="true">Independent</option>
                    <option value="false">Not Independent</option>
                </select>


                <select className="filter-by-timezones" onChange={(e) => { setQuery({ ...query, timezone: e.target.value }) }}>
                    <option value="" hidden>By TimeZones</option>
                    <option value="" >All TimeZones</option>
                    {countriesData.getAllTimeZones().map((timezone, index) => <option key={index} value={timezone}>{timezone}</option>)}
                </select>
            </div>
        </div>
    )
}