import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api/auth",
  withCredentials: true,
});


export async function login(username, password){
    const response = api.post("/login",{
        username, password
    })

    return response.data
}


export async function register(username, email, password){
    const response = api.post("/register",{
        username, email, password
    })
}

export async function get_me(){
    const response = api.get("/");
    return response.data
}

