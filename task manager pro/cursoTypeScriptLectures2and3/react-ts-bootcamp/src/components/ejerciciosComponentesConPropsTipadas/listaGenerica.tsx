import type { JSX } from "react";

interface ListaProps<T> {
    elementos: T[];
    render: (item: T) => JSX.Element;
}

const Lista = <T,>({ elementos, render }: ListaProps<T>) => {
    return (
        <ul>
            {elementos.map((item, index) => (
                <li key={index}>{render(item)}</li>
            ))}
        </ul>
    );
}

export default Lista;