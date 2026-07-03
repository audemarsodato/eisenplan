import { useState } from "react"

export default function Signup() {
        const [ showPassword, setShowPasssword ] = useState(false)

        return (
                <section className="signup-page">
                        <div className="signup-container">
                                <h1>sign up</h1>
                                <p>Already have an account? <a href="#">Log in</a></p>
                                <form>
                                        <label>E-mail</label> 
                                        <br />
                                        <input type="email"/>
                                        <label>Password</label>
                                        <br />
                                        <div className="password-input-container">
                                                <input type={showPassword ? "text" : "password"}/>
                                                <button type="button" className="toggle-password-button">
                                                        <span className="material-symbols-outlined">{showPassword ? "visibility_off" : "visibility"}</span>
                                                </button>
                                        </div>

                                        <button type="submit">Sign up</button>
                                </form>
                        </div>
                </section>
        )
}