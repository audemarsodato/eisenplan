import { useState } from 'react'
import { Link } from 'react-router-dom'
import userUserContext from '../hooks/useUserContext'
import useToastContext from '../hooks/useToastContext'

export default function Signup() {
        const [ email, setEmail ] = useState(null)
        const [ password, setPassword ] = useState(null)
        const [ showPassword, setShowPasssword ] = useState(false)

        const [ isLoading, setIsLoading ] = useState(false)
        const { showToast } = useToastContext()
        const { dispatch } = userUserContext()
 
        async function handleSignup(event) {
                event.preventDefault()

                setIsLoading(true)

                const response = await fetch(`${import.meta.env.VITE_API_URL}/api/users/signup`, {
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

                                        <button type="submit" onClick={handleSignup} disabled={isLoading}>{isLoading ? 'Signing up...' : 'Sign up'}</button>
                                </form>
                        </div>
                </section>
        )
}