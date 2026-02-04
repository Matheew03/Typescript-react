export const TiposBasicos = () => {
    //Código typescript
    //Tipos d edatos
    //Cadenas - string
    //let nombre: string | number = "Mathew";
    //nombre = 22;
    //let nombre: string = "Mathew";


    //Tipos de datos - constantes
    const nombre: string = "Mathew";
    const edad: number = 22;
    const donanteOrganos: boolean = true;

    //Tipos d edatos - arreglos
    const poderes: string[] = ["velocidad", "volar", "invisibilidad"];

    //agregar elementos en el arreglo
    poderes.push("fuerza");

    return (
        <div>
            <h3>TiposBasicos</h3>
            {nombre}, {edad}, {donanteOrganos ? "donante" : "no donante"}
            <br />
            {poderes.join(", ")}
        </div>
    )
}
