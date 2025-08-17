import { Checkbox } from '@mantine/core';
import EmailBox from "./EmailBox";
import PasswordBox from './PasswordBox';
import FormBtn from './FormBtn';
import IllustrationPart from "./IllustrationPart";
import { Link } from 'react-router-dom';
import { useRef, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const LoginPage = () => {

    const navigate = useNavigate();
    const loginForm = useRef();
    const { setUserData } = useContext(UserContext);


    const [loginValues, setLoginValues] = useState({ email: "", password: "" });
    const [isUserExist, setIsUserExist] = useState({ val: false, data: "" });
    const handleChange = (key, value) => {
        setLoginValues({ ...loginValues, [key]: value });
    };

    async function handleLogin(e) {
        e.preventDefault();

        try {
            const response = await fetch('/server/login', {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(loginValues),
            });
            if (response.ok) {
                const result = await response.json();
                setIsUserExist({ val: true, data: "" });
                console.log(result);

                setUserData(result.user);
                navigate('/user-account');
                return;
            } else {
                const result = await response.json();
                setIsUserExist({ val: false, data: result.message });
                alert(result.message);

            }
        } catch (error) {
            console.error('Error logging in user', error);
            alert('An error occurred. Please try again.');
            setIsUserExist({ val: false, data: '' });
        }

    }


    return (
        <div className="w-full lg:h-screen h-max flex flex-col lg:flex-row">
            <div className="bg-[#242424] lg:w-1/2 w-full text-white flex justify-center items-center p-10">
                <div className="Login flex flex-col justify-center items-center p-2 px-8 gap-y-6 w-full sm:w-[80%] xl:w-[70%]">
                    <div className="self-start">
                        <div className="font-bold text-2xl text-[#18e2ca] tracking-wider">LOGIN</div>
                        <span>Doesn&apos;t have an account yet ? </span>
                        <button className="text-[#18e2ca] font-medium hover:underline decoration-1 underline-offset-2 ml-1" ><Link to="/sign-up">Sign Up</Link></button>
                    </div>
                    <form onSubmit={handleLogin} ref={loginForm} className='flex flex-col w-full gap-y-6'>
                        <EmailBox getMailIDValue={(value) => {
                            handleChange("email", value)
                        }} showError={isUserExist}></EmailBox>
                        <PasswordBox pwdLabel="Password" getPwdValue={(value) => {
                            handleChange("password", value)
                        }} showError={isUserExist}></PasswordBox>
                        <div className="checkBox w-full">
                            <Checkbox
                                label="Remember me"
                                color="#18e2ca"
                            />
                        </div>
                        <FormBtn type="submit" label="LOGIN"></FormBtn>
                    </form>
                </div>
            </div>
            <IllustrationPart></IllustrationPart>
        </div>

    )
}

export default LoginPage