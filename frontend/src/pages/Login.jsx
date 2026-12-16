import { useState } from "react"
import { Link } from 'react-router-dom'
import userUserContext from '../hooks/useUserContext'
import useToastContext from '../hooks/useToastContext'

// TODO
//      wrap the fetch with try catch to handle internet connection errors and unresponsive backend api
//      create a reusable component for the password input in signup and login
export default function Login() {
        const [ email, setEmail ] = useState(null)
        const [ password, setPassword ] = useState(null)
        const [ showPassword, setShowPasssword ] = useState(false)

        const [ isLoading, setIsLoading ] = useState(false)
        const { showToast } = useToastContext()
        const { dispatch } = userUserContext()

        async function handleLogin(event) {
                event.preventDefault()

                setIsLoading(true)

                const response = await fetch(`${import.meta.env.VITE_API_URL}/api/users/login`, {
                        method: 'POST',
                        headers: {
                                'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({email, password})
                })
                const json = await response.json()

                if (!response.ok) {
                        setIsLoading(false)
                        showToast(json.error)
                        return
                }

                localStorage.setItem('user', JSON.stringify(json))
                dispatch({type: 'LOGIN', payload: json})
                setIsLoading(false)
        }

        return (
                <section className="login-page">
                        <header>
                                <h1><Link to={'/'}>EisenPlan</Link></h1>
                        </header>
                        <div className="login-container">
                                <h1>Log in</h1>
                                <p className="signup-prompt">
                                        <span>Don't have an account?</span> <Link to="/signup">Sign up</Link>
                                </p>
                                <form>
                                        <label>E-mail</label> 
                                        <br />
                                        <input type="email" className="email-input" onChange={event => setEmail(event.target.value)}/>
                                        <br />
                                        <label>Password</label>
                                        <br />
                                        <div className="password-input">
                                                <input type={showPassword ? "text" : "password"} onChange={event => setPassword(event.target.value)}/>
                                                <div className="toggle-password">
                                                        <button type="button" onClick={() => setShowPasssword(!showPassword)}>
                                                                <span className="material-symbols-outlined">
                                                                        {showPassword ? "visibility_off" : "visibility"}
                                                                </span>
                                                        </button>
                                                </div>
                                        </div>

                                        <button type="submit" onClick={handleLogin}>{isLoading ? 'Logging in...' : 'Log in'}</button>
                                </form>
                        </div>
                </section>
        )
}