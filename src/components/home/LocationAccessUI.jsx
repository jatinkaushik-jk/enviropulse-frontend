import Loader from '../Loader';

const LocationAccessUI = function () {

    return (
        <>
            <div className="w-4/5 lg:w-1/2 h-2/3 rounded bg-[#242424] flex flex-col justify-center items-center gap-y-8 p-2">
                <Loader></Loader>
                <div id="loader-content" className="text-center w-[90%]">
                    <b className="text-md sm:text-lg font-semibold tracking-wider pt-6 pb-2 block">Detecting Your Location</b>
                    <p className="px-6 text-xs sm:text-sm">Please allow location access to EnviroPulse. <br />Your current location will be displayed on the app and  used
                        for  calculating real time weather</p>
                </div>
            </div>
        </>
    )
}
export default LocationAccessUI;