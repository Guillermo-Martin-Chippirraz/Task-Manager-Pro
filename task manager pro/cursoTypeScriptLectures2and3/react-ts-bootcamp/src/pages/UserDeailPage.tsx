import { useParams } from "react-router-dom"

const UserDetailPage = () => {
    const { id } = useParams();

    return <p>Detalle del usuario con id: {id}</p>;
};

export default UserDetailPage;