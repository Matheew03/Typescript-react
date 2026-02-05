import axios from "axios";

export const reqResApi = axios.create({
    baseURL: "https://reqres.in/api",
    headers: {
        "x-api-key": "reqres_7dcf4e1b576f4c32b161699fe8470dc7"
    },
});