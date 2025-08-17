import WeatherMain from "../weather/WeatherMain.jsx";
import Insights from "./Insights.jsx";
import Dashboard from "../Dashboard.jsx";

const HomePage = () => {


    return (
        <div id="mainBG" className="w-full lg:w-screen lg:h-screen bg-[#242424] flex flex-col lg:flex-row">
            <WeatherMain></WeatherMain>
            <Dashboard showSocial={false}>
                <Insights></Insights>
            </Dashboard>
        </div>
    )
}

export default HomePage;