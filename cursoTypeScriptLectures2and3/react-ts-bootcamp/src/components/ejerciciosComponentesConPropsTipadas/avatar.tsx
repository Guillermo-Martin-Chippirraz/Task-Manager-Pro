interface avatar{
    url: string,
    size: number
}

function Avatar({url, size}: avatar){
    const talla = {
        width: size,
        height: size
    }
    return <img src={url} style={talla} />
}

export default Avatar;

/* 
Solución:

interface AvatarProps {
    url: string;
    size: number;
}

const Avatar = ({ url, size }: AvatarProps) => {
    return (
        <img
            src={url}
            alt="avatar"
            style={{
                width: size,
                height: size,
                borderRadius: "50%",
                objectFit: "cover"
            }}
        />
    );
};

export default Avatar;

Puntuación: 9/10
Observación: Falta alt, pero no afecta funcionalidad, solo accesibilidad.
*/