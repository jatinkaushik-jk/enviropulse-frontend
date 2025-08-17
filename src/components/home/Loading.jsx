import { useEffect, useState } from "react";
import LocationAccessUI from "./LocationAccessUI.jsx";
import WelcomeUI from "./WelcomeUI.jsx";

const Loading = function () {
    const [showComponent, setShowComponent] = useState(false);

    useEffect(() => {

        // For rendering loading component
        setTimeout(() => {
            setShowComponent(true)
        }, 6500);


    }, [])

    return (
        <>
            <div id="loading-bg" className="w-screen h-svh bg-[#e1f7f5] text-white flex flex-col justify-center items-center gap-y-5">
                <h1 className="text-[#18E2CA] text-5xl sm:text-7xl font-bold drop-shadow-md">Enviro Pulse</h1>
                {!showComponent && <WelcomeUI></WelcomeUI>}
                {showComponent && <LocationAccessUI ></LocationAccessUI>}
            </div>
        </>
    )
}

export default Loading;