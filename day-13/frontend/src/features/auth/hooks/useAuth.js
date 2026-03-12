import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { get_me, login, register } from "../services/auth.api";

export const useAuth = ()=>{
    const context = useContext(AuthContext);

    const {user, setUser, loading, setLoading} = context;


    const handleLogin = async (username, password)=>{
        setLoading(true)

        const response = await login(username, password)

        setUser(response)

        setLoading(false)
    }

    const handleRegister = async (username, email, password)=>{
     setLoading(true)   

     const response = await register(username, email, password)

     setUser(response)

     setLoading(false)
    }

    const handleGetMe = async ()=>{
        setLoading(true)

        const response = await get_me();

        setUser(response)

        setLoading(false)
    }


    return {
        user, loading, handleLogin, handleRegister, handleGetMe
    }
}