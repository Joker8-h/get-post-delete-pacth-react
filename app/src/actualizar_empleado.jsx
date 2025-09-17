import React, { useState } from "react";
import { useParams } from "react-router-dom";
function Actualizardat() {
const { idempleado } = useParams();
    const [nombre, setNombre] = useState("");
    const [cargo, setCargo] = useState("");
    const [salario, setSalario] = useState("");
    const [fecha, setFecha] = useState("");

    async function actualizar(e) {
        e.preventDefault();
        await fetch(`https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/empleados?id=eq.${idempleado}`
            , {
                method: 'PATCH',
                headers: {
                    'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                    'Content-Type': 'application/json'
                }, body: JSON.stringify({
                    nombre: nombre,
                    cargo: cargo,
                    salario: salario,
                    fecha_ingreso: fecha
                })
            }
        )
    }
    return (
        <div>
            <h2>
                ACTUALIZAR EMPLEADOS
            </h2>
            <form onSubmit={actualizar}>
                <input type="text" placeholder="nombre"onChange={(event)=>setNombre(event.target.value)}  />
                <input type="text" placeholder="cargo" onChange={(event)=>setCargo(event.target.value)} />
                <input type="text" placeholder="salario" onChange={(event)=>setSalario(event.target.value)} />
                <input type="date" placeholder="fecha ingreso" onChange={(event)=>setFecha(event.target.value)} />
                <button type="submit">ACTUALIZAR</button>
            </form>
        </div>
    )
}
export default Actualizardat;
