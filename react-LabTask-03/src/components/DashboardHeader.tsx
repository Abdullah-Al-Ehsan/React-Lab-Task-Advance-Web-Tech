import { FaHeart } from "react-icons/fa";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { IoMdMoon } from "react-icons/io";
import { IoIosSunny } from "react-icons/io";



interface DashBoard {
    title: string,
    tagline: string,
    navbar: { label: string; href: string }[],
    favoriteCount: number

}

const DashboardHeader = ({ title, tagline, navbar, favoriteCount }: DashBoard) => {


    const themeCtx = useContext(ThemeContext);
    if (!themeCtx) throw new Error("DashboardHeader must be used inside ThemeProvider");
    const { theme, toggleTheme } = themeCtx;

    return (
        <div className="dashboard-header">
            <div className="header-text">
                <h2>{title}</h2>
                <h4>{tagline}</h4>
            </div>

            <div className="nav">
                {
                    navbar.map((nav, idx) => <a key={idx} href={nav.href}> {nav.label} </a>)
                }
            </div>
            <div className="fav-count">
                <FaHeart /> Favorites: {favoriteCount}
            </div>

            <button
                type="button"
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
                 {theme === "light" ? <IoMdMoon /> : <IoIosSunny />}
            </button>

        </div>
    );
};

export default DashboardHeader;