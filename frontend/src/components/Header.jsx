import userUserContext from "../hooks/useUserContext"

export default function Header() {
        const { user, dispatch } = userUserContext()

        function handleLogout() {
                localStorage.removeItem('user')
                dispatch({type: 'LOGOUT'})
        }

        return (
                <header>
                        <p>{user.email}</p>
                        <div className="actions">
                                <button className="logout-button" onClick={handleLogout}>Log out</button>
                        </div>
                </header>
        )
}