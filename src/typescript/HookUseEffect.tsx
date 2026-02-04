import { useEffect, useState } from "react";

export const HookUseEffect = () => {
    //hook useState: permite cambiar el estado de una variable, objeto.....
    const [valor, setValor] = useState<boolean>(false);

    //función que trabaje con el setValor para cambiar el estado
    const cambiarValor = (): void => {
        setValor(!valor);
    }

    //hook useEffect: permite ejecutar código en segundo plano dentro de nuestro componenete
    //1. Se monta o se carga el componente
    //2. Si existe una lista de dependencias

    useEffect(() => {
        //código a ejecutar en segundo plano
        console.log("Desde el usseEffect");

    }, [valor])  //[] corchetes vacíos no tiene dependencias
    //eliminar los corchetes para que se ejecute el hook cada vez que el componente sufre un cambio

    return (
        <div>
            <h3>Hook - UseEffect</h3>
            <button onClick={cambiarValor}>Cambiar</button>
        </div>
    )
}
