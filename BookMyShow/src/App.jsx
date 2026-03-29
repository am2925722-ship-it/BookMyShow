import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './component/navbar/NavBar';
import LocationSetter from './pages/LocationSetterPage/LocationSetter';
import MovieDetail from './pages/MoviesPage/MovieDetail';
import Theatres from './pages/TheatresPage/Theatres';
import Movies from './pages/MoviesPage/Movies';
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
          <Route path="/theatres/:movieId"      element={<Theatres />} />
        </Routes>
      )}
    </>
  );
}

export default App;