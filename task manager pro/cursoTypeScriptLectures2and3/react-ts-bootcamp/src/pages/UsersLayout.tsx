import { Link, Outlet } from "react-router-dom"

const UsersLayout = () => {
    return (
        <div>
            <h1>Users</h1>
            <nav>
                <Link to="/users">Lista</Link>
            </nav>

            <hr />

            <Outlet />
        </div>
    );
};

export default UsersLayout;