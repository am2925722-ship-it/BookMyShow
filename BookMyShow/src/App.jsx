import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './component/navbar/NavBar';
import LocationSetter from './pages/LocationSetterPage/LocationSetter';
import Movies from './pages/MoviesPage/movies';
import MovieDetail from './pages/MoviesPage/MovieDetail';
import './App.css';

function App() {
  const [isCitySelected, setIsCitySelected] = useState(false);

  return (
    <>
      <NavBar />

      {!isCitySelected && (
        <LocationSetter setIsCitySelected={setIsCitySelected} />
      )}

      {isCitySelected && (
        <Routes>
          <Route path="/"                     element={<Movies />} />
          <Route path="/movies/:slug/:id"     element={<MovieDetail />} />
        </Routes>
      )}
    </>
  );
}

export default App;