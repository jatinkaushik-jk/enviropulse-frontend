import InsightCard from "./weatherCards/InsightCard";
import AqiCard from "./weatherCards/AqiCard";
import HumidityCard from "./weatherCards/HumidityCard";
import SunriseSunset from "./weatherCards/SunriseSunset";
import Visibility from "./weatherCards/Visibility";

const Highlights = () => {


    return (
        <div id="highlights" className="w-full px-4">
            <h4 className="text-xl font-bold">Today&apos;s Highlights</h4>
            <div className="mt-6 flex flex-row gap-6 lg:gap-x-10 justify-center flex-wrap">
                <InsightCard>
                    <AqiCard></AqiCard>
                </InsightCard>
                <InsightCard>
                    <HumidityCard></HumidityCard>
                </InsightCard>
                <InsightCard>
                    <SunriseSunset></SunriseSunset>
                </InsightCard>
                <InsightCard>
                    <Visibility></Visibility>
                </InsightCard>
            </div>
        </div>
    )
}

export default Highlights