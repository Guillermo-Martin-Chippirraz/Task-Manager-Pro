import { useNavigate } from "react-router-dom"

const Navegador = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/about");
    };

    return <button onClick={handleClick}>Ir a About</button>
};

export default Navegador;