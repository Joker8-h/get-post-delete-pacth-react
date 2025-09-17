import { useEffect, useState } from "react";
import { useNavigate} from "react-router-dom";
import './table.css';


function EmpleadoGet() {
   
    const [empleado, setEmpleado] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        traerdatos();
    }, []);

    const actualizardat = (id) => {
        alert(`Actualizar empleado con ID: ${id}`);
        navigate('/empleado/actualizar/' + id);
    };

    const eliminardat = async (id) => {
        alert(`Eliminar empleado con ID: ${id}`);

        await fetch(`https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/empleados?id=eq.${id}`, {
            method: 'DELETE',
            headers: {
                'apikey': 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
            }
        });

        traerdatos();

    };

    const traerdatos = async () => {

        const response = await fetch("https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/empleados", {
            headers: {
                apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
            }
        });
        const data = await response.json();
        setEmpleado(data);

    };

    return (
        <div>
            <h1>Tabla</h1>
            <table>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>nombre</th>
                        <th>cargo</th>
                        <th>salario</th>
                        <th>fecha ingreso</th>
                        <th>opciones</th>
                    </tr>
                </thead>
                <tbody>
                    {empleado.map((emp) => (
                        <tr key={emp.id}>
                            <td>{emp.id}</td>
                            <td>{emp.nombre}</td>
                            <td>{emp.cargo}</td>
                            <td>{emp.salario}</td>
                            <td>{emp.fecha_ingreso}</td>
                            <td>
                                <button onClick={() => actualizardat(emp.id)}>actualizar</button>
                                <button onClick={() => eliminardat(emp.id)}>eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default EmpleadoGet;