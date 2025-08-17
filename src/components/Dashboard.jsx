import { ImBehance2 } from "react-icons/im";
import { BsLinkedin } from "react-icons/bs";
import { ImGithub } from "react-icons/im";
import { SiInstagram } from "react-icons/si";

const Dashboard = (props) => {
    return (
        <div className="bg-[#e1f7f5] p-4 w-full h-max lg:h-screen lg:w-[70%] rounded-t-3xl lg:rounded-none lg:rounded-s-3xl lg:shadow-[-4px_0_0.5rem_rgba(0,0,0,0.6)] shadow-[0_-6px_0.8rem_rgba(0,0,0,0.6)] flex flex-col gap-y-5 overflow-hidden overflow-y-auto">
            <div className="p-1 pt-0 flex flex-row justify-end"><img src="./Logo.svg" alt="logo" className=" object-contain w-14" /></div>
            {props.children}
            {props.showSocial && <div className="flex flex-row items-center justify-between">
                <div className="text-lg font-medium text-[#18e2ca] drop-shadow-sm">By Jatin Kaushik</div>
                <div className="flex flex-row items-center justify-center text-[#242424] gap-x-4 text-xl pe-2">
                    <a href="https://github.com/jatinkaushik-jk" target="_blank" rel="noopener noreferrer" ><ImGithub /></a>
                    <a href="https://linkedin.com/in/jatinkaushik-jk" target="_blank" rel="noopener noreferrer" ><BsLinkedin /></a>
                    <a href="https://behance.net/jatinkaushik-jk" target="_blank" rel="noopener noreferrer" ><ImBehance2 /></a>
                    <a href="https://instagram.com/jatinkaushik-jk" target="_blank" rel="noopener noreferrer" ><SiInstagram /></a>
                </div>
            </div>}
        </div>
    )
}

export default Dashboard