import { Textarea, Checkbox } from '@mantine/core';
import FormBtn from "../forms/FormBtn.jsx";
import { FiUpload } from 'react-icons/fi';
import { useContext, useEffect, useRef, useState } from 'react';
import { UserContext } from '../context/UserContext.jsx';

const TaskDetails = ({ taskTitle = "", taskDescription = "", taskID }) => {


    const [taskImg, setTaskImg] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const { setUserData } = useContext(UserContext);
    const userTaskImage = useRef();
    const userTaskFeelings = useRef();

    useEffect(() => {
        const taskImgField = document.getElementById("taskImg");
        taskImgField.addEventListener('change', (e) => {
            let picture = e.target.files;
            if (picture[0]) {
                if (picture[0].size > 999999) {
                    // console.log('Image size should be less than 1 MB');
                    e.target.value = null;
                    alert('Image size should be less than 1 MB');
                } else {
                    setTaskImg(URL.createObjectURL(picture[0]));
                }
            }
        });
        taskImgField.addEventListener('click', () => {
            taskImgField.value = null;
            setTaskImg("");
        });

        return () => {
            taskImgField.removeEventListener('change', () => { });
            taskImgField.removeEventListener('click', () => { });
        }

    }, []);

    const handleTaskSubmit = async (e) => {

        e.preventDefault();
        try {
            setIsLoading(true);
            const formData = new FormData(e.currentTarget);
            formData.append('taskID', taskID);
            for (let pair of formData.entries()) {
                console.log(pair[0] + ', ' + pair[1]);
            }
            // sending the form data to the server
            const response = await fetch('/server/task-submit', {
                method: 'POST',
                body: formData,
            })
            const result = await response.json();
            if (response.ok) {
                console.log(result.message);
                setUserData(result.user);
            }
            alert(result.message);
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            <h3 className="text-xl font-bold text-[#18e2ca] tracking-wide p-2 px-4">{taskTitle}</h3>
            <form onSubmit={handleTaskSubmit} className='mt-3' encType="multipart/form-data">
                <div className='flex flex-row gap-x-4 px-2 justify-around'>
                    <div className='grid justify-items-center text-sm font-medium px-2'>
                        <label htmlFor="taskImg" className='group w-48 h-48 bg-[#eee] border-2 border-[#18e2ca] grid place-content-center place-items-center hover:bg-[#ccc] hover:bg-blend-multiply cursor-pointer transition-opacity bg-contain bg-center bg-no-repeat' style={{ backgroundImage: `url(${taskImg})` }}>
                            <FiUpload className="text-3xl opacity-0 transition-opacity group-hover:opacity-100 drop-shadow-lg text-white" />
                            <input ref={userTaskImage} type="file" name="taskImg" required id="taskImg" accept='.jpg, .jpeg, .png' className='opacity-0 absolute' />
                        </label>
                        <div>Upload your task image here</div>
                        <div className='text-red-500 text-xs justify-self-start pl-2'>*image size limit 1 MB</div>
                    </div>
                    <div className="task-description w-1/2">
                        <h4 className='font-medium text-lg'>Description</h4>
                        <p className='leading-tight text-sm mt-1'>{taskDescription}</p>
                    </div>
                </div>
                <div className='p-4 px-8 mt-2'>
                    <Textarea
                        label="Write your feelings"
                        withAsterisk
                        name='userFeelings'
                        description="in 120 characters only"
                        placeholder="What do you like about the task ?"
                        maxLength={120}
                        ref={userTaskFeelings}
                        required
                    />
                </div>
                <div className='p-4 px-8'>
                    <Checkbox
                        defaultChecked
                        required
                        name='user-consent'
                        label="I agree to share my details"
                        description="I am providing the consent to use your  details for general purpose and marketing."
                        color="#18e2ca"
                        size='xs'
                    />
                </div>
                <div className='w-20 mx-8'>
                    <FormBtn type="submit" label={isLoading ? 'submitting...' : 'Submit'} disabled={isLoading}></FormBtn>
                </div>
            </form>
        </>
    )
}

export default TaskDetails