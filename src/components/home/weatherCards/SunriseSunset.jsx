import { FaArrowAltCircleUp } from "react-icons/fa";
import { FaArrowAltCircleDown } from "react-icons/fa";
import { useContext, useEffect, useState } from 'react';
import { WeatherContext } from '../../context/WeatherContext';
import { Loader } from "@mantine/core";

const SunriseSunset = () => {

  const { astroData } = useContext(WeatherContext);
  const [sunrise, setSunrise] = useState("");
  const [sunset, setSunset] = useState("");

  useEffect(() => {
    if (astroData) {
      setSunrise(astroData.astronomy.astro.sunrise);
      setSunset(astroData.astronomy.astro.sunset);
    }
  }, [astroData]);

  if (Boolean(astroData) == false) {
    return <div className='w-full h-full grid place-content-center place-items-center'><Loader color="#18e2ca" type="bars" /></div>;
  }

  return (
    <div className="grid w-full h-full px-1">
      <h4 className="text-md text-[#808080] font-semibold px-1">Sunrise & Sunset</h4>
      <div id="sunrise" className="font-semibold text-xl justify-self-center flex flex-row justify-center items-start gap-4"><span><FaArrowAltCircleUp className="text-[#18e2ca] text-3xl" /></span> {sunrise}</div>
      <div id="sunset" className="font-semibold text-xl justify-self-center flex flex-row justify-center items-start gap-4 "><span><FaArrowAltCircleDown className="text-[#18e2ca] text-3xl" /></span> {sunset}</div>
    </div>
  )
}

export default SunriseSunset;