
const PendingTask = ({ taskTitle, setTaskDetail, taskID, taskPoints }) => {

    const handleClick = (e) => {
        setTaskDetail(e.target.getAttribute('data-id'));
    }
    return (
        <div onClick={handleClick} data-id={taskID} className='p-2 bg-white border-2 border-[#18e2ca] rounded-md cursor-pointer hover:bg-[#e1f7f5] flex flex-row justify-between items-center'>
            <div data-id={taskID} className='font-medium text-md'>{taskTitle}</div>
            <div className="px-2 ms-4 font-bold text-[#18e2ca] border rounded-full border-[#18e2ca]">{taskPoints}</div>
        </div>
    )
}

export default PendingTask;