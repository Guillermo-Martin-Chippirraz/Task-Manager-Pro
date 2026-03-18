//Los children son contenidos envueltos por componentes.
//Para tiparlos, se utiliza React.ReactNode
interface CardProps {
    children: React.ReactNode;
}

const Card = ({ children }: CardProps) => {
    return <div className="card">{children}</div>;
};

export default Card;