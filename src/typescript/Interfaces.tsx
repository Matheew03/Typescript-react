//Crear una interfaz que define la estructura de objeto persona
interface Persona {
    nombreCompleto: string;
    edad: number;
    direccion: Direccion;
}

interface Direccion {
    pais: string;
    ciudad: string;
    casaNumero: number;
}



export const Interfaces = () => {

    //Crear objeto
    const persona: Persona = {
        nombreCompleto: "Mathew",
        edad: 22,
        direccion: {
            pais: "Ecuador",
            ciudad: "Quito",
            casaNumero: 123
        }
    }



    //aceder a las propiedades del objeto
    //persona.direccion;
    //persona.nombreCompleto = "Mathew";
    //las interfaces no se pueden ionstancias
    //const personaIntancia = new Persona();

    return (
        <div>
            <h3>Interfaces</h3>
            {JSON.stringify(persona)}
        </div>
    )
}
