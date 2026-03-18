import { useState, useEffect } from "react";

const TemporizadorSimple = () => {
    const [segundos, setSegundos] = useState<number>(0);

    useEffect(() => {
        const id = setInterval(() => {
            setSegundos(prev => prev + 1);
        }, 1000);

        return () => {
            clearInterval(id);
        };
    }, []);

    return <p>Han pasado {segundos} segundos.</p>;
}

export default TemporizadorSimple;