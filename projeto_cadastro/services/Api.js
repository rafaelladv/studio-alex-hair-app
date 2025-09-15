import axios from "axios";

//string de conexão
const api = axios.create({
    baseURL: "http://localhost:19006/"
});

export default api;