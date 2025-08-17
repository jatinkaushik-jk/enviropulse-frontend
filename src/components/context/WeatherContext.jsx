import { createContext, useContext, useState, useEffect } from 'react';
import { LocationContext } from './LocationContext';

export const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
    const [weather, setWeather] = useState(null);
    const [astroData, setAstroData] = useState(null);
    const [latitude, setLatitude] = useState('');
    const [longitude, setLongitude] = useState('');
    const { location } = useContext(LocationContext);

    const API_KEY = '8befb2a98c934e0e92150852242707'; // For Weather details

    useEffect(() => {
        if (location.latitude) {
            setLatitude(location.latitude);
            setLongitude(location.longitude);
        }
    }, [location])

    useEffect(() => {

        if (!latitude || !longitude) return;

        const date = new Date();
        const weatherUrl = `notRun http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${latitude},${longitude}&aqi=yes`;
        const astroUrl = `notRun http://api.weatherapi.com/v1/astronomy.json?key=${API_KEY}&q=${latitude},${longitude}&dt=${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
        const options = { method: 'GET' };

        const fetchWeather = async () => {
            try {
                const [weatherResponse, astroResponse] = await Promise.all([
                    fetch(weatherUrl, options),
                    fetch(astroUrl, options)
                ]);

                if (!weatherResponse.ok || !astroResponse.ok) {
                    throw new Error('Failed to fetch weather data');
                }

                const weatherResult = await weatherResponse.json();
                const astroResult = await astroResponse.json();

                setWeather(weatherResult);
                setAstroData(astroResult);
            } catch (error) {
                console.error('Error fetching weather data:', error);
            }
        };
        fetchWeather();
    }, [latitude, longitude]);

    return (
        <WeatherContext.Provider value={{ weather, astroData, setLatitude, setLongitude }}>
            {children}
        </WeatherContext.Provider>
    );
};
