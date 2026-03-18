import { createContext, useContext } from "react";

//createContext
const Context = createContext<string>("valor por defecto");

//Provider
const Componente = () => {
    const value = useContext(Context); //useContext
    return <p>{value}</p>
};

export default Componente;