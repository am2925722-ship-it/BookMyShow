import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { cityList } from './City.config';
import {
  setLocation,
  fetchMoviesRequest,
} from '.././LocationSetterPage/redux/locationSetter.actions';
import './LocationSetter.scss';

const LocationSetter = ({ setIsCitySelected }) => {
  const dispatch = useDispatch();

  const exploreHandler = (city) => {
    const selectedCity = city.name;

    // store in redux
    localStorage.setItem('selectedCity', selectedCity);
    dispatch(setLocation(selectedCity));

    // store in localStorage

    // call movies API
    dispatch(fetchMoviesRequest(selectedCity));

    setIsCitySelected(true);
  };

  return (
    <div className="location-setter-container">
      <h2>Select Your City</h2>

      <div className="city-list-container">
        {cityList.map((city) => (
          <div
            key={city.id}
            className="city-option"
            onClick={() => exploreHandler(city)}
          >
            {city.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LocationSetter;
