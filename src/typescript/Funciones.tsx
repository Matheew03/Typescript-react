
export const Funciones = () => {
    //Funciones return
    const sumar = (): number => {
        //llamar funcion void
        mensaje();

        return 1 + 2;
    }

    //Funcones con parámetros
    const multiplicar = (num1: number, num2: number): number => {
        return num1 * num2;
    }

    //Funciones void
    const mensaje = (): void => {
        console.log("Hola segundo sistemas");
    }

    return (
        <div>
            <h3>Funciones</h3>
            <span>El resultado de la suma es: {sumar()}</span>
            <br />
            <span>El resultado de la multiplicacion es: {multiplicar(7, 2)}</span>

        </div>
    )
}
