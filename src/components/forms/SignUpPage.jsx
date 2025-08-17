import { Checkbox } from '@mantine/core';
import EmailBox from "./EmailBox";
import PasswordBox from './PasswordBox';
import FormBtn from './FormBtn';
import IllustrationPart from "./IllustrationPart";
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from "react-router-dom";

const SignUpPage = () => {

    const navigate = useNavigate();
    const [formValues, setFormValues] = useState({ email: "", password: "", confirmPassword: "" });
    const [isMatch, setIsMatch] = useState({ val: true, data: "" });

    const handleChange = (key, value) => {
        setFormValues({ ...formValues, [key]: value });
    };

    async function handleSubmit(e) {
        const { password, confirmPassword } = formValues;
        e.preventDefault();
        if (password.length < 8) {
            alert("Password value is less than 8");
        }
        if (confirmPassword !== password) {
            setIsMatch({ val: false, data: "Password should be same" });
        } else if (password.length >= 8 && confirmPassword == password) {
            setIsMatch({ val: true, data: "" });

            try {
                const response = await fetch('/server/register', {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formValues),
                });

                if (response.status == 409) { alert('User with this email already exist,\nTry Login!') }
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                // const result = await response.json();
                // console.log(result);
                navigate("/login");
                alert('Registration successful');
            } catch (error) {
                console.error('Error registering user', error);
            }

        }
    }

    return (
        <div className="w-full lg:h-screen h-max flex flex-col lg:flex-row">
            <div className="bg-[#242424] lg:w-1/2 w-full text-white flex justify-center items-center p-10 sm:px-10 px-4">
                <div className="Login flex flex-col justify-center items-center p-2 px-8 gap-y-6 w-full sm:w-[80%] xl:w-[70%]">
                    <div className="self-start">
                        <div className="font-bold text-2xl text-[#18e2ca] tracking-wider">SIGN UP</div>
                        <div>Create your account on EnviroPulse</div>
                        <button className='text-[#18e2ca] font-normal hover:underline decoration-1 underline-offset-2 ml-1'><Link to="/login">Already have an account ?</Link></button>
                    </div>
                    <form onSubmit={handleSubmit} method='POST' className="w-full flex flex-col gap-y-6">
                        <EmailBox isRequired={true} getMailIDValue={(value) => {
                            handleChange("email", value)
                        }}></EmailBox>
                        <PasswordBox getPwdValue={(value) => {
                            handleChange("password", value)
                        }} pwdLabel="Set Password" forgotLabel={false} isRequired={true} showTooltip={true} />
                        <PasswordBox getPwdValue={(value) => {
                            handleChange("confirmPassword", value)
                        }} showError={isMatch} pwdLabel="Confirm Password" forgotLabel={false} isRequired={true} />
                        <div className="checkBox w-full">
                            <Checkbox
                                defaultChecked
                                label="I agree to give my creditionals to EnviroPulse"
                                description="All your details are secured with us and will use them with your consent only"
                                color="#18e2ca"
                                size="xs"
                                required
                            />
                        </div>
                        <FormBtn type='submit' label="SIGN UP" />
                    </form>
                </div>
            </div>
            <IllustrationPart></IllustrationPart>
        </div>

    )
}

export default SignUpPage;