import { TiTick } from "react-icons/ti";

const CompletedTask = ({ taskTitle }) => {
    return (
        <div className='flex felx-col justify-between items-center p-2 bg-[#e1f7f5] border-2 border-[#18e2ca] rounded-md'>
            <div className='font-medium text-md'>{taskTitle}</div>
            <div className='bg-[#18e2ca] h-6 w-6 ms-4 rounded-md flex justify-center items-center mx-1'><TiTick className='w-6 h-6 text-[#e1f7f5]' /></div>
        </div>
    )
}

export default CompletedTask;