import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Main from './pages/Main'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Kanban from './pages/kanban/Kanban'
import userUserContext from './hooks/useUserContext'

export default function App() {
        const { user } = userUserContext()

        return (
                <BrowserRouter>
                        <Routes>
                                <Route path='/' element={user ? <Main /> : <Navigate to={'/login'} />}/>
                                <Route path='/kanban' element={user ? <Kanban /> : <Navigate to={'/login'} />} />
                                <Route path='/signup' element={!user ? <Signup /> : <Navigate to={'/'} />}/>
                                <Route path='/login' element={!user ? <Login /> : <Navigate to={'/'} />}/>
                        </Routes>
                </BrowserRouter>
        )
}