import { FaHeart } from "react-icons/fa";


interface DashBoard {
    title: string,
    tagline: string,
    navbar: { label: string; href: string }[],
    favoriteCount: number

}

const DashboardHeader = ({ title, tagline, navbar, favoriteCount }: DashBoard) => {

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

        </div>
    );
};

export default DashboardHeader;