import { createContext, useEffect, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {

    const [userData, setUserData] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    async function fetcUserDetails() {
        try {
            const response = await fetch('/server/get-user-details');
            if (response.ok) {
                const result = await response.json();
                setUserData(result.user);
                setIsAuthenticated(true);
                return;
            }
            setIsAuthenticated(false);

        } catch (err) {
            console.error('Error in getting user details: ', err);
        }
    }
    useEffect(() => {
        fetcUserDetails();
    }, [setUserData]);


    return (
        <UserContext.Provider value={{ userData, setUserData, isAuthenticated }}>
            {children}
        </UserContext.Provider>
    );

}