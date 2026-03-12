import { Link } from "react-router-dom"
import "../shared/form.scss"
const Login = () => {

     return (
        <main className="login-page">
            <div className="form-container">
                <h1>Login</h1>
                <form>
                    <div className="form-group">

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
                <p>Don't have an account? <Link to="/register">Register here</Link></p>
            </div>
        </main>
    )
}

export default Login