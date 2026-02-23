// import components
import SearchBar from "./searchBar"
import LocationDropdown from "./LocationDropdown"
import Login from "./Login"
// import styling
import './navbar.scss'

const NavBar = () => {
    return (
        <div className="navbar">
            <div className='bookmyshow-logo'>
                <img src="/src/assets/react.svg" alt="BookMyShow Logo" />
            </div>
            <div className='search-bar'>
                <SearchBar />
            </div>
            <div className='location-dropdown'>
                <LocationDropdown />
            </div>
            <div className='sign-in-button'>
                <Login />
            </div>
        </div>
    )
}

export default NavBar