import Card from "../childrenPrueba"

interface Producto{
    nombre: string,
    precio: number,
    enStock: boolean,
    urlImg?: string
}

function ProductCard({nombre, precio, enStock, urlImg}: Producto) {
    const url = (urlImg) ? urlImg : "https://png.pngtree.com/png-clipart/20230126/original/pngtree-100-natural-product-lebel-design-free-vector-transparent-background-png-image_8931766.png";
    const available = (enStock) ? "Sí" : "No";
    return <Card>
        <image href={url}/>
        <h2>{nombre}</h2>
        <p>Precio: {precio} €</p>
        <p>¿En Stock? {available}</p>
    </Card>
}

export default ProductCard

/*
Solución:

interface ProductoProps {
    nombre: string;
    precio: number;
    enStock: boolean;
}

const Producto = ({ nombre, precio, enStock }: ProductoProps) => {
    return (
        <div style={{ padding: "1rem", border: "1px solid #ddd" }}>
            <h3>{nombre}</h3>
            <p>Precio: {precio} €</p>
            <p style={{ color: enStock ? "green" : "red" }}>
                {enStock ? "Disponible" : "Agotado"}
            </p>
        </div>
    );
};

export default Producto;

Puntuación: 6/10
Observaciones: 
· <image> no existe en HTML
· href no es válido en una imagen
· Esto hace que la imagen no se renderice, lo cual es un fallo funcional real
*/