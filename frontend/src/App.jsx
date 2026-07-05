import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Main from './pages/Main'
import Signup from './pages/Signup'
import Login from './pages/Login'
import userUserContext from './hooks/useUserContext'

export default function App() {
        const { user } = userUserContext()

        return (
                <BrowserRouter>
                        <Routes>
                                <Route path='/' element={user ? <Main /> : <Login />}/>
                                <Route path='/signup' element={!user ? <Signup /> : <Main />}/>
                                <Route path='/login' element={!user ? <Login /> : <Main />}/>
                        </Routes>
                </BrowserRouter>
        )
}