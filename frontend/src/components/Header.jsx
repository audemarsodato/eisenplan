import { Link } from "react-router-dom"
import userUserContext from "../hooks/useUserContext"

export default function Header() {
        const { user, dispatch } = userUserContext()
        const username = user.email.split('@')[0]

        function handleLogout() {
                localStorage.removeItem('user')
                dispatch({type: 'LOGOUT'})
        }

        return (
                <header>
                        <p className="header__username">{username}</p>
                        {/* <p></p> */}
                        <div className="actions">
                                <Link className="toggle-kanban" to={'/kanban'}>Kanban</Link>
                                <button className="logout-button" onClick={handleLogout}>Log out</button>
                        </div>
                </header>
        )
}