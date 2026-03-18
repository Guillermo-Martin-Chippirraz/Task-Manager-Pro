import React from "react";

interface TemporizadorProps {
    segundos: number;
    onFinish: () => void;
}

const Temporizador = ({segundos, onFinish}: TemporizadorProps) => {
    React.useEffect(() => {
        const timer = setTimeout(() => {
            onFinish();
        }, segundos * 1000);
        return () => clearTimeout(timer);
    }, [segundos, onFinish]);
}

export default Temporizador;