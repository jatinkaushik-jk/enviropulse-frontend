

const RewardCard = ({ imgURL, reqCoins, isClaimed }) => {

    return (
        <div className={`absolute drop-shadow-[0_2px_0.4rem_rgba(0,0,0,0.15)] top-0 z-[4] h-max translate-x-[-3rem]`} style={{ left: `${reqCoins * 1.5}%` }}>
            <div className="cursor-pointer">
                <div className={`reward-card w-24 h-28 rounded bg-[#808080] bg-center bg-cover hover:scale-105 transition-all ${isClaimed && "bg-blend-multiply"}`} style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 90%, 60% 90%, 50% 100%, 40% 90%, 0 90%)', backgroundImage: `url(${imgURL})` }}>
                </div>
            </div>
            <div className="text-center font-semibold mt-3">⭐{reqCoins}</div>
        </div>
    )
}

export default RewardCard