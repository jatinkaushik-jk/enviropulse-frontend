import WeatherMain from "../weather/WeatherMain.jsx";
import Dashboard from "../Dashboard.jsx";
import UserDetails from "./UserDetails.jsx";


const AccountPage = () => {

    return (
        <div id="mainBG" className="w-full lg:w-screen lg:h-screen bg-[#242424] flex flex-col lg:flex-row">
            <WeatherMain></WeatherMain>
            <Dashboard showSocial={true}>
                <div className="bg-white rounded-md mt-[-0.8rem] h-full">
                    <h3 className="text-xl font-bold text-[#18e2ca] tracking-wide p-2 px-4">Account</h3>
                    <div className="grid md:grid-cols-2 gap-y-6 h-full">
                        <UserDetails />
                    </div>
                </div>
            </Dashboard>
        </div>
    )
}

export default AccountPage;