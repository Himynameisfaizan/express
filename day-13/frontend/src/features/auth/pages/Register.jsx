import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";


const Register = () => {

    const {loading, handleRegister} = useAuth();

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate();


  const handling = async (e) => {
    e.preventDefault();

    await handleRegister(username, email, password);

    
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
          <h1>Register</h1>
          <form onSubmit={handling}>
            <input
            onInput={(e)=>{setUsername(e.target.value)}}
              type="text"
              name="username"
              id="username"
              placeholder="Enter Name"
            />
            <input
            onInput={(e)=>{setEmail(e.target.value)}}
              type="email"
              name="email"
              id="email"
              placeholder="Enter Email Address"
            />
            <input
            onInput={(e)=>{setPassword(e.target.value)}}
              type="text"
              name="password"
              id="password"
              placeholder="Enter Password"
            />
            <button className="button primary-button">Register</button>
          </form>
          <p>
            Already have an account <Link to={"/login"}> login here</Link>
          </p>
        </div>
      </main>
    </>
  );
};

export default Register;