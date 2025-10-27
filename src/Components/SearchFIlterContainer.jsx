import SearchBar from "./SearchBar";
import FilterMenu from "./FilterMenu";


// Styles
import '../Styles/search-filter-container.css'


export default function SearchFIlterContainer({ query, setQuery }) {
    return (
        <div className="search-filter-container">
            <SearchBar query={query} setQuery={setQuery} />
            <FilterMenu query={query} setQuery={setQuery} />
        </div>
    )
}