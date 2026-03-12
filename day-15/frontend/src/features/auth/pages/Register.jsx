import React from 'react'
import { Link } from 'react-router-dom'

const Register = () => {
  return (
          <main className="login-page">
            <div className="form-container">
                <h1>Register</h1>
                <form>
                    <div className="form-group">

                    <input
                        label="Name"
                        placeholder="Enter your email"
                        />

                    <input
                        label="Email"
                        placeholder="Enter your email"
                        />
                    <input
                        label="Password"
                        placeholder="Enter your password"
                        />
                    <button className='button' type="submit">Login</button>
                        </div>
                </form>
                <p>Already have an account? <Link to="/login">Login here</Link></p>
            </div>
        </main>
  )
}

export default Register