import { Autocomplete, Loader } from '@mantine/core';
import { useRef, useState } from 'react';

const EmailBox = ({ isRequired = false, getMailIDValue = function () { }, showError = "" }) => {

    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);
    const [emailValue, setEmailValue] = useState('');
    const timeoutRef = useRef(-1);

    const handleChange = (val) => {
        window.clearTimeout(timeoutRef.current);
        setEmailValue(val.toLowerCase());
        setData([]);

        if (val.trim().length === 0 || val.includes('@')) {
            setLoading(false);
        } else {
            setLoading(true);
            timeoutRef.current = window.setTimeout(() => {
                setLoading(false);
                setData(['gmail.com', 'outlook.com', 'yahoo.com'].map((provider) => `${val}@${provider}`));
            }, 1000);
        }
        getMailIDValue(val);
    };
    return (
        <div className="EmailBox w-full">
            <Autocomplete
                value={emailValue}
                data={data}
                size="md"
                onChange={handleChange}
                error={!showError.val ? showError.data : ""}
                rightSection={loading ? <Loader size="1rem" /> : null}
                label="Email"
                placeholder="Your email address"
                required={isRequired}
            />
        </div>
    )
}

export default EmailBox;