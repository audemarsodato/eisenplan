import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Main from './pages/Main'
import Signup from './pages/Signup'
import Login from './pages/Login'

export default function App() {

        return (
                <BrowserRouter>
                        <Routes>
                                <Route path='/' element={<Main />}/>
                                <Route path='/signup' element={<Signup />}/>
                                <Route path='/login' element={<Login />}/>
                        </Routes>
                </BrowserRouter>
        )
}