import { PasswordInput, Tooltip } from '@mantine/core';
import { Link } from 'react-router-dom';

const PasswordBox = ({ pwdLabel, forgotLabel = true, isRequired = false, showTooltip = false, getPwdValue = function () { }, showError = "" }) => {


    function handleInput(e) {
        getPwdValue(e.target.value);
    }


    return (
        <div className="PasswordBox w-full">
            <Tooltip label="Password must contain at least 8 characters" color="#18e2ca" position="bottom-start" withArrow events={{ hover: showTooltip, focus: false }} openDelay={300} transitionProps={{ transition: 'fade' }}>
                <PasswordInput onInput={handleInput} error={!showError.val ? showError.data : ""} placeholder="Your password" size="md" label={pwdLabel} required={isRequired} />
            </Tooltip>
            {forgotLabel && <Link to="/forgot-password" className="text-[#18e2ca] text-sm hover:underline float-right pr-1" >
                Forgot password?
            </Link>}

        </div>
    )
}

export default PasswordBox