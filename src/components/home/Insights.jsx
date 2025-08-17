import { IoIosArrowForward } from "react-icons/io";
import DoYouKnow from "./DoYouKnow.jsx";
import Highlights from "./Highlights.jsx";
import Recommendations from "./Recommendations.jsx";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext.jsx";

const Insights = () => {

    const { userData } = useContext(UserContext)

    const navigate = useNavigate();

    function handleTrackClick() {
        userData ? navigate("/user-contribution") : navigate('/login');
    }
    return (
        <div className="flex flex-col gap-y-12">
            <DoYouKnow></DoYouKnow>
            <Highlights></Highlights>
            <Recommendations></Recommendations>

            <div className="flex flex-row items-center font-semibold justify-end pb-1 px-2 mt-[-1rem]">
                <button className="hover:underline hover:underline-offset-4 cursor-pointer" onClick={handleTrackClick}>Track our Contributions</button> <span><IoIosArrowForward className="text-[#18e2ca] text-xl" /></span>
            </div>
        </div>
    )
}

export default Insights;