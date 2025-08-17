import { createContext, useState, useEffect, useRef } from 'react';
import { Alert, Modal } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { TbInfoCircle } from "react-icons/tb";

export const LocationContext = createContext();

export const LocationProvider = ({ children }) => {
    const [location, setLocation] = useState({ latitude: null, longitude: null });
    const [error, setError] = useState(null);
    const alertWindow = useRef();
    const [opened, { open, close }] = useDisclosure(false);


    useEffect(() => {
        const fetchLocation = async () => {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        setLocation({
                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude,
                        });
                    },
                    (err) => {
                        if (err.PERMISSION_DENIED) {
                            open();
                        }
                        // setError(err.message);
                    }
                );
            } else {
                setError('Geolocation is not supported by this browser.');
            }
        };
        fetchLocation();
    }, []);

    return (
        <>
            <LocationContext.Provider value={{ location, error }}>
                {children}
            </LocationContext.Provider>
            <Modal ref={alertWindow} opened={opened} onClose={close} withCloseButton={false} centered padding={0}>
                <Alert variant="light" color="#18e2ca" title="Allow Locarion Access" icon={<TbInfoCircle />} className="font-medium text-sm">
                    You sholud allow location access to EnviroPulse for getting your weather insights and recommend related solutions.
                </Alert>
            </Modal>
        </>
    );
};
