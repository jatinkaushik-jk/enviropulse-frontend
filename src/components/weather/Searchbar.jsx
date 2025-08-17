import { IoSearch } from "react-icons/io5";
import { useContext, useState, useEffect } from "react";
import { WeatherContext } from "../context/WeatherContext.jsx";
import { LocationContext } from "../context/LocationContext.jsx";
import { Loader } from '@mantine/core';

const Searchbar = () => {

    const { setLatitude, setLongitude } = useContext(WeatherContext);
    const { location } = useContext(LocationContext);
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
        }, 1000); // delay in sending search request

        return () => {
            clearTimeout(handler);
        };
    }, [searchTerm]);

    useEffect(() => {
        const fetchCoordinates = async (cityName) => {

            if (!cityName) {
                if (location && location.latitude && location.longitude) {
                    setLatitude(location.latitude);
                    setLongitude(location.longitude);
                }
                return;
            }

            setIsLoading(true);

            const API_KEY = '9e0b1f22f80e4c42aa06ffce3e90745c';
            const geoCodingURL = `https://api.geoapify.com/v1/geocode/search?city=${cityName}&apiKey=${API_KEY}`;

            try {
                const response = await fetch(geoCodingURL);
                const data = await response.json();
                if (data.features && data.features.length > 0) {
                    const { lat, lon } = data.features[0].properties;
                    setLatitude(lat);
                    setLongitude(lon);

                } else {
                    console.error('City not found');
                }
            } catch (error) {
                console.error('Error fetching geocoding data:', error);
            } finally {
                setIsLoading(false)
            }
        };
        fetchCoordinates(debouncedSearchTerm);
    }, [debouncedSearchTerm, setLongitude, setLatitude, location]);

    const handleChangeCity = (e) => {
        setSearchTerm(e.target.value);
    };
    const handleSearch = (e) => {
        e.preventDefault();
        setDebouncedSearchTerm(searchTerm); // Trigger the search immediately when the button is clicked
    };

    return (
        <div id="SearchBar" className="flex items-center justify-center gap-x-4 w-full p-2 lg:my-0 my-8 lg:place-self-start">
            <input type="search" placeholder="Search city" value={searchTerm} onChange={handleChangeCity} name="search" id="search" className="rounded-sm w-5/6 text-[#242424] p-1" />
            <button onClick={handleSearch}><IoSearch className="w-[1.4em] h-[1.4em] text-[#ccc] hover:text-white" /></button>
            {isLoading && <Loader color="#18e2ca" size='sm'></Loader>}

        </div>
    )
}

export default Searchbar;