// Styles
import '../Styles/search-bar.css'


export default function SearchBar({ query, setQuery }) {
    return (
        <div className="search-bar">
            <span className="search-icon">⌕</span>
            <input name="SearchBar" type="text" className="search-input" placeholder="Search a country" onChange={(e) => { setQuery({ ...query, search: e.target.value }) }} />
        </div>
    )
}