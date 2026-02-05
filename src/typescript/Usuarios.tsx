import { useEffect, useState } from "react"
import { reqResApi } from "../api/reqRes"
import type { ListaUsuarios, Usuario } from "../interfaces/interfaceUsers";
import { Usuario } from '../interfaces/interfaceUsers';

export const Usuarios = () => {
    //hook useEstate: permite manejar el estado de la lista de usuarios
    const [users, setUsers] = useState<Usuario[]>([]);
    //hook useEffect: permite ejecutar código en segundo plano
    useEffect(() => {
        //llamar a la API
        reqResApi.get<ListaUsuarios>("/users")
            .then(resp => {
                //console.log(resp.data.data);
                //modificar el valor de mi arreglo users con el arreglo del API
                setUsers(resp.data.data);
            })
            .catch(console.log);

    }, []);

    //Funcion para mostrar dinamicamente la lista de ususaios en la tabla
    const itemUsuario = (Usuario: Usuario) => {
        return (
            <tr>
                <td>Foto</td>
                <td>Mathew Castro</td>
                <td>mathew@gmail.com</td>
            </tr>
        )
    }


    return (
        <div>
            <h3 className="mb-3">Lista de Usuarios</h3>
            <table className="table table-striped table-hover table-bordered">
                <thead className="table-dark">
                    <tr>
                        <th>Avatar</th>
                        <th>Nombre</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Foto</td>
                        <td>Mathew Castro</td>
                        <td>mathew@gmail.com</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}
