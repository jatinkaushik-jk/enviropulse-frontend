import DayDate from "./DayDate.jsx";
import Navbar from "../Navbar.jsx";
import Searchbar from "./Searchbar.jsx";
import WeatherOverview from "./WeatherOverview.jsx";

const WeatherMain = () => {
    return (
        <div id="WeatherMain" className="text-white grid lg:w-[30%] w-full h-full p-3">
            <Navbar></Navbar>
            <div className="hidden md:block">
                <Searchbar></Searchbar>
                <WeatherOverview ></WeatherOverview>
                <DayDate></DayDate>
            </div>
        </div>
    )
}

export default WeatherMain;