import userUserContext from "../hooks/useUserContext"

export default function Header() {
        const { user } = userUserContext()

        return (
                <header>
                        <p>{user}</p>
                        <div className="actions">
                                <button className="logout-button">Log out</button>
                        </div>
                </header>
        )
}