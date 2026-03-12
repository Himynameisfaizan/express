import React, { useState } from "react";
import "../style/form.scss";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";



const Login = () => {
    const {user, loading, handleLogin} = useAuth()

    const [username, setUsername] = useState("")
    const [password, setPassword ] = useState("")

    const navigate = useNavigate();

  const handling = async (e) => {
    e.preventDefault();

    await handleLogin(username, password);

    navigate("/")
  };

  if(loading){
    return (<main>
        <h1>Loading...</h1>
    </main>)
  }

  return (
    <>
      <main>
        <div className="form-container">
          <h1>Login</h1>
          <form onSubmit={handling}>
            <input
            onInput={(e)=>{setUsername(e.target.value)}}
              type="text"
              name="username"
              id="username"
              placeholder="Enter Name"
            />
            <input
            onInput={(e)=>{setPassword(e.target.value)}}
              type="text"
              name="password"
              id="password"
              placeholder="Enter Password"
            />
            <button className="button primary-button">Login</button>
          </form>
          <p>
            Don't have an account <Link to={"/register"}> register here</Link>
          </p>
        </div>
      </main>
    </>
  );
};

export default Login;