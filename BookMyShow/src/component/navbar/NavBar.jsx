import SearchBar from './SearchBar';
import LocationDropdown from './LocationDropdown';
import Login from './Login';
import './navbar.scss';

const NavBar = () => {
  const handleLogoClick = () => {
    window.location.href = '/';
  };

  return (
    <div className="navbar">
      <div className="bookmyshow-logo">
        <img
          src="/src/assets/react.svg"
          alt="BookMyShow Logo"
          onClick={handleLogoClick}
        />
      </div>
      <div className="search-bar">
        <SearchBar />
      </div>
      <div className="location-dropdown">
        <LocationDropdown />
      </div>
      <div className="sign-in-button">
        <Login />
      </div>
    </div>
  );
};

export default NavBar;
