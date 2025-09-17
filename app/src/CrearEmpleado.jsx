import React, { useState } from "react";

function CrearEmpleado() {
    const [nombre, setNombre] = useState("");
    const [cargo, setCargo] = useState("");
    const [salario, setSalario] = useState("");
    const [fecha, setFecha] = useState("");

   async function guardar(e) {
    e.preventDefault();
       await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/empleados",{
        method: 'POST',
        headers:{
            'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
            'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
            'Content-Type': 'application/json'
       },
       body: JSON.stringify({
        nombre: nombre,
        cargo: cargo,
        salario: salario,
        fecha_ingreso: fecha
         })
    }
    );
   }
    return (
        <div>
            <h2>CREAR EMPLEADO</h2>
            <form onSubmit={guardar}>
                <input type="text" placeholder="nombre" onChange={e => setNombre(e.target.value)}
                />
                <input type="text" placeholder="cargo" onChange={e => setCargo(e.target.value)}
                />
                <input type="text"placeholder="salario"onChange={e => setSalario(e.target.value)}
                />
                <input type="date" placeholder="fecha ingreso" onChange={e => setFecha(e.target.value)}
                />
                <button type="submit">guardar</button>
            </form>
        </div>
    );
}

export default CrearEmpleado;