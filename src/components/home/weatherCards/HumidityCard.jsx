import { useContext, useState, useEffect } from 'react';
import { WeatherContext } from '../../context/WeatherContext';
import { Loader } from '@mantine/core';

const HumidityCard = () => {

    const { weather } = useContext(WeatherContext);

    let [humidity, setHumidity] = useState("");
    let [humidLevel, setHumidLevel] = useState(0);

    useEffect(() => {
        if (weather) {
            setHumidity(weather.current.humidity);
        }
    }, [weather]);

    useEffect(() => {
        if (weather !== null) {
            if (humidity < 25) {
                setHumidLevel("Too Low")
            } else if ((humidity > 25 && humidity < 30) || (humidity > 60 && humidity < 70)) {
                setHumidLevel("Average");
            } else if (humidity > 70) {
                setHumidLevel("Too High");
            } else {
                setHumidLevel("Good 👍🏻");
            }
        }
    }, [weather, humidity]);

    if (Boolean(weather) == false) {
        return <div className='w-full h-full grid place-content-center'><Loader color="#18e2ca" type="bars" /></div>;
    }

    return (
        <div className="grid w-full h-full gap-4 px-1">
            <h4 className="text-md text-[#808080] font-semibold px-1">Humidity</h4>
            <div id="humidity-value" className="font-medium text-5xl place-self-center ">{humidity}%</div>
            <div id="humidity-condition" className="text-lg font-medium self-end">{humidLevel}</div>
        </div>
    )
}

export default HumidityCard