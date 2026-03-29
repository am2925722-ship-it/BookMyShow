import React from 'react'
import { useSelector } from 'react-redux';
import { getNextSevenDaysDetailed, getCurrentDateString } from '../../utility/helper';
import "./Theatres.scss";
const Theatres = () => {
    const { theatresDetails, loading } = useSelector((state) => state.theatresDetail);
    const { movieDetails } = useSelector((state) => state.movieDetail);

    const nextSevenDays = getNextSevenDaysDetailed(getCurrentDateString());
    console.log("Next 7 days:", nextSevenDays);
    if (loading) {
        return <div>Loading theatres...</div>;
    }
    console.log("Theatres from Redux:", theatresDetails);

    return (
        <div className='theatre-page'>
            <div className='dates-container'>
                {nextSevenDays.map((day, index) => (
                    <span key={index} className='date-item'>
                        <p>{day.day}</p>
                        <p>{day.date}</p>
                        <p>{day.month}</p>
                    </span>
                ))}
            </div>
            {theatresDetails ? (
                <>    <div className='theatre-container'>
                    <div className='movie-container'>
                        <h3 className='movie-title'>{movieDetails?.movieName}</h3>
                        <p>Movie runtime : {movieDetails?.durationInMinutes} minutes</p>
                        <p>{movieDetails.genre}</p>
                    </div>

                </div>
                    <div className='theatres-info'>
                        {theatresDetails.map((theatre) => (
                            <div key={theatre.id} className='theatre-card'>
                                <div className='theatre-details'>
                                <h4>{theatre.theatreName}</h4>
                                <p>{theatre.address}</p>
                                </div>

                                {theatre.auditoriums.map((auditorium) => (
                                    <div key={auditorium.id} className='auditorium-card'>

                                        

                                        <div className='shows-container'>
                                            {auditorium.showDTOS.map((show) => (
                                                <div key={show.id} className='show-card'>
                                                    <p>{auditorium.auditoriumName}</p>
                                                    <p>
                                                        {new Date(show.startTime).toLocaleTimeString([], {
                                                            hour: '2-digit',
                                                            minute: '2-digit'
                                                        })}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>

                                    </div>
                                ))}

                            </div>
                        ))}
                    </div></>

            ) : (
                <div>No theatres data available</div>
            )}
        </div>
    )
}

export default Theatres;