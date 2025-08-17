import { useContext } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

const TaskDefault = (props) => {

    const navigate = useNavigate();
    const { userData } = useContext(UserContext);

    function handleClick() {
        if (userData) {
            navigate('/user-tasks');
        } else {
            navigate('/login');
        }

    }
    return (
        <div className="recommended-task flex flex-col mt-4">
            <div className="task w-full flex flex-row gap-x-2 items-center text-xl font-semibold bg-white rounded-xl p-2 px-3 hover:bg-[#18e2ca] transition-all cursor-pointer" onClick={handleClick}>
                <div className="bar font-bold w-[2%]">|</div>
                <div className="task-title w-[94%]">{props.taskContent}</div>
                <div className="arrow w-[4%]"><IoIosArrowForward className="text-3xl" /></div>
            </div>
        </div>
    )
}

export default TaskDefault;