import Card from "../childrenPrueba";

interface user{
    name: string,
    email: string,
    age?: number
}

function UserCard({name, email, age}: user) {
    return <Card>
        <h2>Tarjeta de {name}</h2>
        <p>E-mail: {email}</p>
        <p>Edad: {age ?? "Desconocida"}</p>
    </Card>;
}

export default UserCard;

/*
Solución:

interface UserCardProps {
    name: string;
    email: string;
    age?: number; //opcional
}

const UserCard = ({ name, email, age }: UserCardProps) => {
    return (
        <div style={{ border: "1px solid #ccc", padding: "1rem", borderRadius: "8px" }}>
            <h3>{name}</h3>
            <p>Email: {email}</p>
            {age && <p>Edad: {age}</p>}
        </div>
    );
};

export default UserCard;

Puntuación: 9/10
Observación: La interfaz debe llamarse User (mayúscula), pero esto no afecta funcionalidad.
*/