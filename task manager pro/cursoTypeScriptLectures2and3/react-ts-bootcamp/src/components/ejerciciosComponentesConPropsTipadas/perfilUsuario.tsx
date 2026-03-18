interface Direccion {
    calle: string;
    ciudad: string;
}

interface PerfilProps {
    nombre: string;
    direccion: Direccion;
}

const PerfilUsuario = ({ nombre, direccion}: PerfilProps) => {
    return (
        <div>
            <h2>{nombre}</h2>
            <p>{direccion.calle}, {direccion.ciudad}</p>
        </div>
    );
}

export default PerfilUsuario;