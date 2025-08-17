import { Input, Textarea, Text } from '@mantine/core';
import FormBtn from "../forms/FormBtn.jsx";
import { useRef, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext.jsx';
import { FiUpload } from "react-icons/fi";
import { Avatar } from '@mantine/core';

const UserDetails = () => {

    const { userData, setUserData, setLoginDetails } = useContext(UserContext);

    const navigate = useNavigate();
    const [charCount, setCharCount] = useState(0);
    const descriptionText = useRef();
    const userName = useRef();
    const userEmail = useRef();
    const userProfileIMG = useRef();
    const [isUserNameSet, setIsUserNameSet] = useState(false);

    useEffect(() => {
        if (userData) {
            if (userData.name !== "") {
                userName.current.value = userData.name;
                userName.current.setAttribute('disabled', true);
                setIsUserNameSet(true);
            }
            if (userData.description) {
                descriptionText.current.value = userData.description;
                setCharCount(userData.description.length);
            }
        }
    }, [userData]);

    useEffect(() => {

        const profileInput = document.getElementById("profile");

        profileInput.addEventListener('change', (e) => {
            let picture = e.target.files;
            if (picture[0]) {
                const imgURL = URL.createObjectURL(picture[0]);
                setUserData((prevData) => ({ ...prevData, profilePicture: imgURL }));
            }
        });

    }, [setUserData]);

    function countChar(e) {
        setCharCount((e.target.value).length);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        if (!isUserNameSet) {
            userName.current.setAttribute('disabled', true);
        }

        // Prepare the user details to send
        const updatedDetails = {
            username: userName.current.value,
            description: descriptionText.current.value,
            profileIMG: userProfileIMG.current.files.length > 0 ? URL.createObjectURL(userProfileIMG.current.files[0]) : "",
            email: userEmail.current.value,
        };

        try {
            const response = await fetch('/server/update-user-details', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(updatedDetails),
            });
            // Handle the response
            if (response.ok) {
                setUserData((prevData) => ({ ...prevData, name: updatedDetails.username, description: updatedDetails.description, profilePicture: updatedDetails.profileIMG }));
                alert('User details updated successfully');
                console.log('User details updated successfully');
            } else {
                console.error('Failed to update user details');
            }
        } catch (error) {
            console.error('Error updating user details', error);
        }
    }

    async function handleAccountDelete() {

        const { email } = userData;

        try {
            const response = await fetch('/server/delete-account', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email }),
            });
            if (response.ok) {
                window.localStorage.clear();
                setUserData(null);
                setLoginDetails(null);
                navigate('/login');
            }

        } catch (err) {
            console.error('An Error Occured! User account not deleted', err);
        }
    }

    return (<>
        <div className="profile-section flex flex-col items-center gap-y-3">
            <div id="uploadPic" className="group relative w-44 h-44 bg-[#eee] rounded-full">
                <Avatar variant="transparent" radius="100%" size="100%" color="#fff" src={userData ? userData.profilePicture : ""} />
                <label htmlFor="profile" className="opacity-0 w-full h-full absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] bg-[rgba(0,0,0,0.2)] grid place-content-center rounded-full cursor-pointer group-hover:opacity-100 transition-opacity z-[4]">
                    <FiUpload className="text-2xl" />
                    <input ref={userProfileIMG} type="file" name="profile" id="profile" accept='.jpg, .jpeg, .png' className="opacity-0 absolute w-full h-full" />
                </label>
            </div>
            <div className="font-semibold text-[#242424] text-lg">Profile</div>
        </div>

        <div className="user-details">
            <form onSubmit={handleSubmit} method="" className='flex flex-col p-2 gap-y-4'>
                <div id="username" className="w-[90%] mx-auto">
                    <Input.Wrapper label="Username" withAsterisk id="username">
                        <Input ref={userName} placeholder="Username" defaultValue={userData && userData.name} name='username' required size="md" id="username" aria-label="username" />
                    </Input.Wrapper>
                </div>
                <div id="user-email" className="w-[90%] mx-auto">
                    <Input.Wrapper label="Email" withAsterisk description="" id="user-email">
                        <Input ref={userEmail} placeholder="Email address" name='user-email' value={userData ? userData.email : "example@gmail.com"} required size="md" id="user-email" variant="filled" disabled aria-label="Email Address " />
                    </Input.Wrapper>
                </div>
                <div id="user-description" className="w-[90%] mx-auto">
                    <Textarea
                        size="md"
                        label="Description"
                        defaultValue={userData && userData.description}
                        placeholder="write about yourself"
                        onChange={countChar}
                        ref={descriptionText}
                        maxLength="120"
                        name='user-description'
                    />
                    <div className='p-1 px-2'>
                        <Text component="label" htmlFor="user-description" size="xs" fw={500} className="float-right">{charCount}/120</Text>
                    </div>
                </div>
                <div className="w-[90%] mx-auto">
                    <div className='w-20'>
                        <FormBtn type='submit' label="Save"></FormBtn>
                    </div>
                </div>
            </form>
            <div id="deleteAccount" className="w-[90%] mx-auto mt-20">
                <button className="text-[#fc4545] font-medium p-2 pl-0" onClick={handleAccountDelete}>Delete Account</button>
            </div>

        </div>
    </>

    )
}

export default UserDetails