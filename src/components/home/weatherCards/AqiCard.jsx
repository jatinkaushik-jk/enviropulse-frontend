import { useContext, useState, useEffect } from 'react';
import { WeatherContext } from '../../context/WeatherContext';
import { Loader } from '@mantine/core';

const AqiCard = () => {

    const { weather } = useContext(WeatherContext);
    const [airQuality, setAirQuality] = useState(null);

    let [aqiCondition, setAqiCondition] = useState(0);
    let [aqiRange, setAqiRange] = useState('0%');

    useEffect(() => {
        if (weather) {
            setAirQuality(weather.current.air_quality["gb-defra-index"]);
        }
    }, [weather]);

    useEffect(() => {
        if (airQuality !== null) {
            setAqiRange(`${airQuality * 10}%`);
            if (airQuality < 4) {
                setAqiCondition("Low");
            } else if (airQuality > 3 && airQuality < 7) {
                setAqiCondition("Average");
            } else if (airQuality > 6 && airQuality < 10) {
                setAqiCondition("High");
            } else {
                setAqiCondition("Too High");
            }
        }

    }, [airQuality]);

    if (Boolean(weather) == false) {
        return <div className='w-full h-full grid place-content-center'><Loader color="#18e2ca" type="bars" /></div>;
    }

    // const aqiRange = `from-${Number("5") * 10}%`

    return (
        <>
            <h4 className="text-md text-[#808080] font-semibold px-1">AQI</h4>
            <div className="analytics relative w-full h-[65%] overflow-hidden">
                <div id="meter" className="w-36 h-36 bg-transparent rounded-full border-4 border-[#242424] absolute bottom-[-50%] left-1/2 translate-x-[-50%]">
                    <div id="reading-of-AQI" style={{
                        background: `linear-gradient(to right, #18e2ca ${aqiRange}, transparent ${aqiRange})`
                    }} className={`w-full h-full bg-transparent rounded-full relative z-[2]`} >
                        <div className="w-28 h-28 bg-white rounded-full absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] z-[4]"></div>
                    </div>
                </div>
                <span className="font-medium text-5xl absolute bottom-0 left-1/2 translate-x-[-50%]">{airQuality}</span>
            </div>
            <div className="text-lg font-medium px-1 mt-2">{aqiCondition}</div>
        </>
    )
}

export default AqiCard