import { useState } from "react"
import { Link } from 'react-router-dom'

export default function Login() {
        const [ showPassword, setShowPasssword ] = useState(true)

        return (
                <section className="login-page">
                        <header>
                                <h1><Link to={'/'}>EisenPlan</Link></h1>
                        </header>
                        <div className="login-container">
                                <h1>Sign up</h1>
                                <p className="signup-prompt">
                                        <span>Don't have an account?</span> <Link to="/signup">Sign up</Link>
                                </p>
                                <form>
                                        <label>E-mail</label> 
                                        <br />
                                        <input type="email" className="email-input"/>
                                        <br />
                                        <label>Password</label>
                                        <br />
                                        <div className="password-input">
                                                <input type={showPassword ? "text" : "password"}/>
                                                <div className="toggle-password">
                                                        <button type="button" onClick={() => setShowPasssword(!showPassword)}>
                                                                <span className="material-symbols-outlined">
                                                                        {showPassword ? "visibility_off" : "visibility"}
                                                                </span>
                                                        </button>
                                                </div>
                                        </div>

                                        <button type="submit">Log in</button>
                                </form>
                        </div>
                </section>
        )
}