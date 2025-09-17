import { useState } from 'react'
import Actualizardat from './actualizar_empleado'
import './App.css'
import EmpleadoGet from './Empleaodsget'
import CrearEmpleado from './CrearEmpleado'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
function App() {


  return (
   <div>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<EmpleadoGet></EmpleadoGet>}></Route>
      <Route path="/empleado/actualizar/:idempleado" element={<Actualizardat></Actualizardat>}></Route>

    </Routes>
    </BrowserRouter>
  

   </div>
  )
}

export default App
