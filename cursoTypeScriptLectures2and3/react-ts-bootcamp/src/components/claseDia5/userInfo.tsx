import { useAuth } from "../../context/ClaseDia5/AuthContext"

const UserInfo = () => {
    const { user, logout } = useAuth();

    if (!user) {
        return <p>No has iniciado sesión</p>;
    }

    return (
        <div>
            <p>Hola, {user.name}</p>
            <button onClick={logout}>Cerrar sesión</button>
        </div>
    );
};

export default UserInfo;