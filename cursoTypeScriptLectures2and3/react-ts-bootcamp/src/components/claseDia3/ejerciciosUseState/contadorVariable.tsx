import { useState } from "react"

const ContadorVariable = () => {
    const [count, setCount] = useState<number>(0);
    const [step, setStep] = useState<number>(1);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setStep(
            Number(e.target.value)
        )
    }

    const handleClick = () => {
        setCount((prev) => prev + step);
    }
    
    return(
        <div>
            <p>Valor: {count}</p>
            <input type="number" value = {step}  onChange = {handleChange} />
            <button onClick = {handleClick}>Sumar</button>
        </div>
    );
}

export default ContadorVariable;

/* 
Puntuación: 10/10
*/