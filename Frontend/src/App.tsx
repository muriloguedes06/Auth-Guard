import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from './components/Authenticator/Login/login'
import Register from "./components/Authenticator/Register/register"

import './index.css'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/register' element={<Register />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
