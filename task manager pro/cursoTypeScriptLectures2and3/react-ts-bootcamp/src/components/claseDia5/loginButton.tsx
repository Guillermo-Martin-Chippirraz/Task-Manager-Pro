import { useAuth } from "../../context/ClaseDia5/AuthContext"

const LoginButton = () => {
    const { login } = useAuth();

    const handleLogin = () => {
        login({
            id: 1,
            name: "Joaquin",
            email: "joaquin@example.com"
        });
    };

    return <button onClick={handleLogin}>Iniciar sesión</button>;
};

export default LoginButton;