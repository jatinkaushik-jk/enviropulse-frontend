import { RiMenu2Line } from "react-icons/ri";
import { RxCross1 } from "react-icons/rx";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaBehanceSquare } from "react-icons/fa";
import { GrInstagram } from "react-icons/gr";
import { useContext, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { NavLink, useNavigate } from "react-router-dom";
import { Avatar } from "@mantine/core";
import { UserContext } from "./context/UserContext";

gsap.registerPlugin(useGSAP);

const Navbar = () => {

    const { userData, setUserData, setLoginDetails } = useContext(UserContext);

    const navigate = useNavigate();
    const navbar = useRef();
    const navContent = useRef();
    const [isLogin, setIsLogin] = useState(false);

    function openMenu() {
        let navTL = gsap.timeline();
        navTL.to(navbar.current, {
            display: 'block',
            opacity: 1,
            duration: 0.2,
        });
        navTL.fromTo(navContent.current, {
            x: '-100%',
            ease: 'none',
        }, {
            x: 0,
            duration: .3,
        });
    }
    function closeMenu() {
        let navTL = gsap.timeline();
        navTL.to(navContent.current, {
            x: '-100%',
            ease: 'none',
            duration: 0.3
        });
        navTL.to(navbar.current, {
            opacity: 0,
            display: 'none',
            duration: 0.2,
        });

    }

    const handleLogOut = async () => {
        const { email } = userData;
        try {
            const response = await fetch('/server/logout', {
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

    useEffect(() => {
        if (userData) {
            setIsLogin(true);
        }
    }, [userData])

    return (
        <nav>
            <div className="flex flex-row justify-between items-center">
                <button onClick={openMenu} className="hover:text-[#18E2CA]"><RiMenu2Line className="w-[2em] h-[2em]" /></button>
                <Avatar variant="transparent" radius="xl" size="md" color="#fff" src={userData ? userData.profilePicture : ""} className="cursor-pointer" onClick={() => navigate('/user-account')} />
            </div>
            <div id="navBox" className="hidden opacity-0 fixed top-0 left-0 w-full z-10 bg-[rgba(0,0,0,0.6)] backdrop-blur-sm transition-all" ref={navbar} >
                <div id="navContent" className="h-screen bg-[#242424] rounded-r-2xl shadow-[4px_0_0.5rem_rgba(0,0,0,0.4)] w-full md:w-3/5 lg:w-2/5 grid relative" ref={navContent}>
                    <div className="p-4 justify-self-end "><RxCross1 onClick={closeMenu} className="w-[2em] h-[2em] cursor-pointer text-[#ccc] hover:text-white hover:drop-shadow-[0_0_0.1rem_rgba(255,255,255,0.6)]" /></div>
                    <div className="flex flex-col gap-8 place-items-center text-3xl font-semibold tracking-wide">
                        <NavLink to="/" className="hover:text-[#18E2CA]">HOME</NavLink>
                        <NavLink to="/user-tasks" className="hover:text-[#18E2CA]">TASKS</NavLink>
                        <NavLink to="/user-contribution" className="hover:text-[#18E2CA]">CONTRIBUTION</NavLink>
                        <NavLink to="/user-account" className="hover:text-[#18E2CA]">ACCOUNT</NavLink>
                        {isLogin ? <NavLink to="/login" onClick={handleLogOut} className="text-[#fc4545]">Log out</NavLink> : <NavLink to="/login" className="text-[#18E2CA]">SIGN UP/LOGIN</NavLink>}
                    </div>
                    <div className="flex flex-row gap-4 text-3xl justify-center items-center text-[#ccc] self-end">
                        <a href="http://github.com/jatinkaushik-jk" target="_blank" rel="noopener noreferrer">
                            <FaGithub className="hover:text-[#fff] cursor-pointer transition-all duration-150 " />
                        </a>
                        <a href="http://linkedin.com/in/jatinkaushik-jk" target="_blank" rel="noopener noreferrer">
                            <FaLinkedin className="hover:text-[#fff] cursor-pointer transition-all duration-150" />
                        </a>
                        <a href="http://behance.net/jatinkaushik-jk" target="_blank" rel="noopener noreferrer">
                            <FaBehanceSquare className="hover:text-[#fff] cursor-pointer transition-all duration-150" />
                        </a>
                        <a href="http://instagram.com/jatinkaushik.jk" target="_blank" rel="noopener noreferrer">
                            <GrInstagram className="hover:text-[#fff] cursor-pointer transition-all duration-150" />
                        </a>
                    </div>
                    <div className="text-[#18E2CA] p-2 px-4 text-lg font-semibold tracking-wide relative justify-self-center self-end items-center  ">
                        By Jatin Kaushik
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar