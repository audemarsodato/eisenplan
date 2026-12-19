import { Link } from "react-router-dom"

import userUserContext from "../../../hooks/useUserContext"

export default function Header() {
        const { user, dispatch } = userUserContext()
        const username = user.email.split('@')[0]

        function handleLogout() {
                localStorage.removeItem('user')
                dispatch({type: 'LOGOUT'})
        }
       
        return (
                <header className="kanban__header">
                        <p className="kanban__header__username">{username}</p>
                        <div className="kanban__header__actions">
                                <Link className="toggle-kanban" to={'/'}>EisenPlan</Link>
                                <button className="logout-button" onClick={handleLogout}>Log out</button>
                        </div>
                </header>
        )
}