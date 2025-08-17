import { useEffect, useState } from 'react';
import { useContext } from 'react';
import { WeatherContext } from '../../context//WeatherContext';
import { Loader } from '@mantine/core';

const Visibility = () => {

    const { weather } = useContext(WeatherContext);

    const [visibilityRange, setVisiRange] = useState(0);
    const [visibility, setVisibility] = useState(0);

    useEffect(() => {
        if (weather) {
            setVisibility(weather.current.vis_km);
        }
    }, [weather]);

    useEffect(() => {
        if (weather !== null) {
            if (visibility < 1) {
                setVisiRange("Poor")
            } else if (visibility > 1 && visibility < 6) {
                setVisiRange("Average 🙂");
            } else if (visibility > 6) {
                setVisiRange("Clear 😊");
            } else {
                setVisiRange("Very Clear 😃");
            }
        }
    }, [weather, visibility])

    if (Boolean(weather) == false) {
        return <div className='w-full h-full grid place-content-center'><Loader color="#18e2ca" type="bars" /></div>;
    }


    return (
        <div className="grid w-full h-full gap-4 px-1">
            <h4 className="text-md text-[#808080] font-semibold px-1">Visibility</h4>
            <div id="visibility-value" className="font-medium text-5xl place-self-center ">{visibility} <span className="text-xl">Km</span></div>
            <div id="visibility-condition" className="text-lg font-medium self-end">{visibilityRange}</div>
        </div>
    )
}

export default Visibility;