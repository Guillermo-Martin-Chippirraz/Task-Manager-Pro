import { useEffect, useState } from "react";

const ContadorEffect = () => {
    const [count, setCount] = useState<number>(0);

    const handleClick = () => {
        setCount((prev) => prev + 1);
    };

    useEffect(() => {
        console.log("El contador cambió a", count);
    }, [count]);

    return <button onClick={handleClick}>Aumentar</button>;
};

export default ContadorEffect;