

interface DashBoard {
    title: string,
    tagline: string,
    navbar: { label: string; href: string }[]
}

const DashboardHeader = ({ title, tagline, navbar }: DashBoard) => {

    return (
        <div className="dashboard-header">
            <h2>{title}</h2>
            <h4>{tagline}</h4>

            <div className="nav">
                {
                    navbar.map((nav, idx) => <a key={idx} href={nav.href}> {nav.label} </a>)
                }
            </div>

        </div>
    );
};

export default DashboardHeader;