import { useLocation } from "react-router-dom";

const selected = "bg-zinc-300 rounded-full border-2 border-zinc-800"

export function NaviBar() {
    const location = useLocation();

    return (
        <nav className="w-2/5 h-14 flex flex-row items-center justify-around border-2 border-zinc-400 bg-blue-700 rounded-xl">
            <div id="dashboard" className={location.pathname == "/dashboard" ? selected : "hover:bg-blue-600 hover:rounded-full hover:border hover:transition duration-700 hover:ease-in-out hover:scale-110 hover:border-zinc-800"}>
                <a href="/dashboard">
                    <img src="./dashboard-icon.svg" className="w-7 m-2" alt="calendario-icon" />
                </a>
            </div>
            <div id="calendar" className={location.pathname == "/bills" ? selected : "hover:bg-blue-600 hover:rounded-full hover:border hover:transition duration-700 hover:ease-in-out hover:scale-110 hover:border-zinc-800"}>
                <a href="/bills">
                    <img src="./calendar-icon.svg" className="w-7 m-2" alt="calendario-icon" />

                </a>
            </div>
            <div id="hands" className={location.pathname == "/expenses" ? selected : "hover:bg-blue-600 hover:rounded-full hover:border hover:transition duration-700 hover:ease-in-out hover:scale-110 hover:border-zinc-800"}>
                <a href="/expenses">
                    <img src="./hands-icon.svg" className="w-7 m-2" alt="calendario-icon" />

                </a>
            </div>
            <div id="profile" className={location.pathname == "/profile" ? selected : "hover:bg-blue-600 hover:rounded-full hover:border hover:transition duration-700 hover:ease-in-out hover:scale-110 hover:border-zinc-800"}>
                <a href="/profile">
                    <img src="./profile-icon.svg" className="w-7 m-2" alt="calendario-icon" />
                </a>
            </div>
        </nav>
    )
}