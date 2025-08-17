import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./context/UserContext";

const ProtectedRoutes = ({ children }) => {
    const navigate = useNavigate();
    const { isAuthenticated } = useContext(UserContext);

    useEffect(() => {
        console.log(isAuthenticated);

        if (!isAuthenticated) navigate('/login');
        if (isAuthenticated && (window.location.pathname == '/login' || window.location.pathname == '/sign-up')) navigate('/user-account');
    }, []);

    return (children)
};

export default ProtectedRoutes;