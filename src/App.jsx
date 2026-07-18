import { useState } from "react";
import "./App.css";

function App() {

  const [usuario, setUsuario] = useState({
    nombre: "",
    correo: "",
    contraseña: "",
    telefono: "",
    direccion: ""
  });

  const manejarCambio = (e) => {
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value
    });
  };

  const registrarUsuario = (e) => {
    e.preventDefault();

    alert("Usuario registrado correctamente");

    console.log(usuario);

    setUsuario({
      nombre: "",
      correo: "",
      contraseña: "",
      telefono: "",
      direccion: ""
    });
  };

  return (
    <div className="contenedor">
      <div className="formulario">

        <h1>Registro de Usuarios</h1>
        <p>Proyecto ADSO - React</p>

        <form onSubmit={registrarUsuario}>

          <input
            type="text"
            name="nombre"
            placeholder="Nombre completo"
            value={usuario.nombre}
            onChange={manejarCambio}
          />

          <input
            type="email"
            name="correo"
            placeholder="Correo electrónico"
            value={usuario.correo}
            onChange={manejarCambio}
          />

          <input
            type="password"
            name="contraseña"
            placeholder="Contraseña"
            value={usuario.contraseña}
            onChange={manejarCambio}
          />

          <input
            type="text"
            name="telefono"
            placeholder="Teléfono"
            value={usuario.telefono}
            onChange={manejarCambio}
          />

          <input
            type="text"
            name="direccion"
            placeholder="Dirección"
            value={usuario.direccion}
            onChange={manejarCambio}
          />

          <button type="submit">
            Registrar Usuario
          </button>

        </form>

      </div>
    </div>
  );
}

export default App;