//React no usa eventos del navegador tal cual, sino versiones propias.
function Boton() {
    const handeClick = () => {
        console.log("Click!");
    };

    return <button onClick={handeClick}>Has clis</button>;
}

export default Boton;