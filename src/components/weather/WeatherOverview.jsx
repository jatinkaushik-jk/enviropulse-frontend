import { useContext } from 'react';
import { WeatherContext } from '../context/WeatherContext.jsx';
import Loader from '../Loader.jsx';

const WeatherOverview = () => {

    const { weather } = useContext(WeatherContext);

    if (!weather) {
        return <div className='grid place-items-center scale-90 my-5'><Loader></Loader> <p>Loading...</p></div>;
    }

    return (
        <div id="weather-overview" className="my-4 flex lg:flex-col justify-center items-center lg:items-start">
            <div className='ml-7'>
                <img src={weather.current.condition.icon} alt="weather-icon" className="object-contain w-28 h-28 " />
            </div>
            <div id="weather-details" className="ml-7 p-2 mt-5">
                <div id="temperature" className="text-4xl font-semibold">{weather.current.temp_c} °C</div>
                <div id="weatherDescription" className="text-lg font-medium mt-3">{weather.current.condition.text}</div>
                <div id="region" className="italic text-[#cccccc] text-sm ">{weather.location.name}, {weather.location.region}, {weather.location.country}</div>
            </div>
        </div>
    )
}

export default WeatherOverview