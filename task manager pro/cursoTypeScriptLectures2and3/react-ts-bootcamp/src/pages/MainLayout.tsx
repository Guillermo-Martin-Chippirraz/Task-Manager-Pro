import { Link, Outlet, useNavigate } from "react-router-dom"

const MainLayout = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate("/login", { replace: true });
    };

    return (
        <div>
            <header>
                <nav>
                    <Link to="/">Home</Link> | {" "}
                    <Link to="/about">About</Link> | {" "}
                    <Link to="/users">Users</Link>
                </nav>
                <button onClick={handleLogout}>Logout</button>
            </header>

            <main>
                <Outlet />
            </main>
            
            <footer>
                <p>Copy 2026</p>
            </footer>
        </div>
    );
};

export default MainLayout;