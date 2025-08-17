import WeatherMain from "../weather/WeatherMain.jsx";
import Dashboard from "../Dashboard";
import { Avatar, Progress } from "@mantine/core";
import RewardCard from "./RewardCard";
import ContributionDetails from "./ContributionDetails.jsx";
import { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/UserContext.jsx";
import { useNavigate } from "react-router-dom";
import { MdKeyboardArrowRight } from "react-icons/md";

const ContributionPage = () => {

    const { userData } = useContext(UserContext);

    const [rewardCards, setRewardCards] = useState([
        { id: "01", title: "Croma", reqCoins: 5, imgURL: "https://m.media-amazon.com/images/S/abs-image-upload-na/8/AmazonStores/A21TJRUUN4KGV/19dae191bb75eda8e3fc9ffc1e335b9f.w400.h400.jpg", isClaimed: false },
        { id: "02", title: "Swiggy", reqCoins: 15, imgURL: "https://bsmedia.business-standard.com/_media/bs/img/article/2023-07/17/full/1689574606-2001.png", isClaimed: false },
        { id: "03", title: "Myntra", reqCoins: 30, imgURL: "https://i.pinimg.com/736x/72/5d/42/725d42fb10fe3fbf5239b86897c55780.jpg", isClaimed: false },
        { id: "04", title: "Boat", reqCoins: 40, imgURL: "https://i.pinimg.com/474x/94/f9/06/94f906ed35231eb2f948f73f723495ee.jpg", isClaimed: false },
        { id: "05", title: "Zomato", reqCoins: 52, imgURL: "https://brandmusiq.com/assets/work_banner_vyEql_Zomato.jpg", isClaimed: false },
        { id: "06", title: "Apple", reqCoins: 65, imgURL: "https://idestiny.in/wp-content/uploads/2023/06/Student-discount_1-02.png", isClaimed: false },
    ]);



    return (
        <div id="mainBG" className="w-full lg:w-screen lg:h-screen bg-[#242424] flex flex-col lg:flex-row">
            <WeatherMain></WeatherMain>
            <Dashboard showSocial={true}>
                <div className="rounded-md mt-[-0.8rem] h-full">
                    <div className="flex flex-col gap-4 h-full">
                        <div className="contribution bg-white">
                            <h3 className="text-xl font-bold text-[#18e2ca] tracking-wide p-2 px-4">Your Contribution</h3>
                            <div className="flex flex-col gap-y-2 sm:flex-row items-center justify-around py-4">
                                <div><Avatar variant="transparent" radius="100%" size="150" color="#eee" src={userData ? userData.profilePicture : ""} className="mx-auto" /></div>
                                <div className="p-2">
                                    <ContributionDetails />
                                </div>
                            </div>
                        </div>
                        <div className="rewards bg-white">
                            <h3 className="text-xl font-bold text-[#18e2ca] tracking-wide p-2 px-4">Rewards</h3>
                            <div className="mt-1 relative">
                                <div className="text-[#808080] text-sm font-semibold leading-tight p-1 py-2 text-center mb-10">
                                    Go and collect points<br />by completing the recommended tasks<br />and win exciting rewards.
                                </div>
                                <div id="rewardsContainer" className="p-2 w-full h-max overflow-y-scroll">
                                    <div id="rewardsCardContainer" className="p-2 h-max mr-10" style={{ width: `${rewardCards.length * 15}rem` }}>
                                        <div className="h-40 relative w-full">
                                            {rewardCards.map((card) => {
                                                return (<RewardCard key={card.id} imgURL={card.imgURL} reqCoins={card.reqCoins} isClaimed={card.isClaimed} />)
                                            })}
                                        </div>
                                        <div className="forProgress relative mb-10">
                                            <Progress radius="md" color="#18e2ca" value={userData.earnedPoints * 1.5} transitionDuration={200} />
                                        </div>
                                    </div>

                                    <div className="absolute bottom-[26%] md:bottom-[50%] right-6 text-3xl  text-[#18e2ca] animate-pulse " > <MdKeyboardArrowRight />
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Dashboard>
        </div>
    )
}

export default ContributionPage;