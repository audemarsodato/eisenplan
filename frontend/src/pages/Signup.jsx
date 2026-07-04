import { useState } from "react"
import { Link } from 'react-router-dom'

export default function Signup() {
        const [ showPassword, setShowPasssword ] = useState(true)

        return (
                <section className="signup-page">
                        <header>
                                <h1><Link to={'/'}>EisenPlan</Link></h1>
                        </header>
                        <div className="signup-container">
                                <h1>Sign up</h1>
                                <p className="login-prompt">
                                        <span>Already have an account?</span> <Link to="/login">Log in</Link>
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

                                        <button type="submit">Sign up</button>
                                </form>
                        </div>
                </section>
        )
}