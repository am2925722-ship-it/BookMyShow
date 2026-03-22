import React from 'react';
import { cityList } from '../../pages/LocationSetterPage/City.config';
import { useSelector, useDispatch } from 'react-redux';
import {
  setLocation,
  fetchMoviesRequest,
} from '../../pages/LocationSetterPage/redux/locationSetter.actions';
const LocationDropdown = () => {
  const location = useSelector((state) => state.location.location);
  const dispatch = useDispatch();
  console.log('Selected location from Redux:', location);

  const handleChange = (event) => {
    const selectedCity = event.target.value;
    localStorage.setItem('selectedCity', selectedCity);
    dispatch(setLocation(selectedCity));
    dispatch(fetchMoviesRequest(selectedCity));
  };
  return (
    <div className="locationDropdown">
      <select
        value={location || ''}
        onChange={handleChange}
        className="location-select"
      >
        {cityList.map((city) => (
          <option key={city.id} value={city.name}>
            {city.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LocationDropdown;
