
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:7055/api"
});

export default API;
