interface BotonProps {
    tipo: "primary" | "secondary" | "danger";
    texto: string;
}

const BotonConfigurable = ({ tipo, texto }: BotonProps) => {
    const getColor = () => {
        switch (tipo) {
            case "primary":
                return "blue";
            case "secondary":
                return "gray";
            case "danger":
                return "red";
            default:
                return "black";
        }
    };

    return (
        <button style={{ backgroundColor: getColor(), color: "white", padding: "10px", border: "none", borderRadius: "5px" }}>
            {texto}
        </button>
    );
}

export default BotonConfigurable;