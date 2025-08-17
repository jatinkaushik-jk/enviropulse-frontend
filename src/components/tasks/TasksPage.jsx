import WeatherMain from '../weather/WeatherMain.jsx';
import Dashboard from '../Dashboard.jsx';
import CompletedTask from './CompletedTask.jsx';
import PendingTask from './PendingTask.jsx';
import TaskDetails from './TaskDetails.jsx';
import { useContext, useEffect, useState } from 'react';
import { UserContext } from '../context/UserContext.jsx';
import { useNavigate } from 'react-router-dom';


const TasksPage = () => {

    const { userData } = useContext(UserContext);

    const navigate = useNavigate();
    const [userTasks, setUserTasks] = useState(userData.tasks);
    const [taskData, setTaskData] = useState({ id: "", status: false });


    function showTaskDetails(data) {
        setTaskData({ id: data, status: true });
    }

    useEffect(() => {
        if (!userData) { navigate('/login') }
    })


    return (
        <div id="mainBG" className="w-full lg:w-screen lg:h-screen bg-[#242424] flex flex-col lg:flex-row">
            <WeatherMain></WeatherMain>
            <Dashboard showSocial={true}>
                <div className="mt-[-0.8rem] h-full">
                    <div className="flex flex-col lg:flex-row gap-3 h-full">
                        <div className="lg:w-1/2 w-full bg-white lg:p-0 py-2 h-full">
                            <h3 className="text-xl font-bold text-[#18e2ca] tracking-wide p-2 px-4 mb-2">Your Tasks</h3>
                            {/* User Tasks list*/}
                            <div id='userTasksContainer' className='aus h-[90%]' style={{ overflowY: 'scroll' }}>
                                <div className='p-2 px-4 flex flex-col gap-y-3 h-max'>
                                    {userTasks && userTasks.map((item) => {
                                        if (Object.values(item).includes(false)) {
                                            return <PendingTask setTaskDetail={showTaskDetails} taskID={item.taskID} key={item.taskID} taskTitle={item.taskTitle} taskPoints={item.taskPoints} />
                                        } else {
                                            return <CompletedTask key={item.taskID} taskTitle={item.taskTitle} />
                                        }
                                    })}
                                </div>
                            </div>
                        </div>
                        {/* selected task details */}
                        <div className="lg:w-1/2 w-full bg-white h-full lg:p-0 py-2">
                            {
                                taskData.status && (userTasks.filter(item => item.taskID == taskData.id).map((item) => {
                                    return <TaskDetails key={item.taskID} taskTitle={item.taskTitle} taskDescription={item.taskDescription} taskID={item.taskID} />
                                }))
                            }{
                                !taskData.status && <div className='w-full h-full flex flex-col gap-4 items-center justify-center p-4'><div className='font-semibold text-lg lg:text-base mb-2'>Task details will appear here!</div><img src="../src/assets/mobile-task.svg" alt="task-details-illustration" className='w-1/2' /></div>
                            }
                        </div>
                    </div>
                </div>
            </Dashboard>
        </div>
    )
}

export default TasksPage;