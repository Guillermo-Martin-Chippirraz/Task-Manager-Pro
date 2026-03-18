interface alert {
    tipo: "success" | "error" | "warning",
    mensaje: string
}

function Alerta({tipo, mensaje}: alert) {
    const successStyle = {
        color: 'blue'
    };
    const errorStyle = {
        color: 'red'
    };
    const warningColor = {
        color: 'yellow'
    };
    
    if(tipo === "success")
        return <p style={successStyle}>Éxito: {mensaje}</p>
    else if(tipo === "error")
        return <p style={errorStyle}>Error: {mensaje}</p>
    else return <p style={warningColor}>Precaución: {mensaje}</p>
}

export default Alerta;

/*
Solución:

interface AlertaProps {
    tipo: "success" | "error" | "warning";
    mensaje: string;
}

const colores = {
    success: "#4caf50",
    error: "#f44336",
    warning: "#ff9800"
};

const Alerta = ({ tipo, mensaje }: AlertaProps) => {
    return (
        <div
            style={{
                backgroundColor: colores[tipo],
                color: "white",
                padding: "0.75rem",
                borderRadius: "6px"
            }}
        >
            {mensaje}
        </div>
    );
};

export default Alerta;

Puntuación: 10/10
*/