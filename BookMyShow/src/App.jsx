import NavBar from './component/navbar/NavBar';
import './App.css';
import LocationSetter from './pages/LocationSetterPage/LocationSetter';
import { useState } from 'react';
import Movies from './pages/MoviesPage/movies';
// page open -> location setter ->select city -> location setter disappears -> locationdropdown also set with selected city -> according to location content appears
function App() {
  const [isCitySelected, setIsCitySelected] = useState(false);
  return (
    <>
      <div>
        <NavBar />
      </div>
      {!isCitySelected && (
        <LocationSetter setIsCitySelected={setIsCitySelected} />
      )
      }
      {isCitySelected && <Movies />}
    </>
  );
}

export default App;
