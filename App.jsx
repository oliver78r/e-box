import { useEffect, useState } from "react";
import "./App.css";

const boxeadoresIniciales = [
  {
    id: 1,
    nombre: "Saúl Álvarez",
    apodo: "Canelo",
    edad: 35,
    nacionalidad: "México",
    division: "Supermediano",
    victorias: 63,
    derrotas: 3,
    empates: 2,
    kos: 39,
    guardia: "Ortodoxo",
    estado: "Activo",
  },
  {
    id: 2,
    nombre: "Terence Crawford",
    apodo: "Bud",
    edad: 38,
    nacionalidad: "Estados Unidos",
    division: "Welter",
    victorias: 40,
    derrotas: 0,
    empates: 0,
    kos: 31,
    guardia: "Zurdo",
    estado: "Activo",
  },
  {
    id: 3,
    nombre: "Naoya Inoue",
    apodo: "Monster",
    edad: 33,
    nacionalidad: "Japón",
    division: "Supergallo",
    victorias: 27,
    derrotas: 0,
    empates: 0,
    kos: 24,
    guardia: "Ortodoxo",
    estado: "Activo",
  },
];

function App() {
  const [pagina, setPagina] = useState("inicio");
  const [boxeadores, setBoxeadores] = useState([]);
  const [boxeadorSeleccionado, setBoxeadorSeleccionado] = useState(null);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    const datosGuardados = localStorage.getItem("boxeadores");

    if (datosGuardados) {
      setBoxeadores(JSON.parse(datosGuardados));
    } else {
      setBoxeadores(boxeadoresIniciales);
      localStorage.setItem("boxeadores", JSON.stringify(boxeadoresIniciales));
    }
  }, []);

  const guardarBoxeadores = (nuevosBoxeadores) => {
    setBoxeadores(nuevosBoxeadores);
    localStorage.setItem("boxeadores", JSON.stringify(nuevosBoxeadores));
  };

  const verPerfil = (boxeador) => {
    setBoxeadorSeleccionado(boxeador);
    setPagina("perfil");
  };

  const registrarBoxeador = (evento) => {
    evento.preventDefault();

    const formulario = evento.target;

    const nuevoBoxeador = {
      id: Date.now(),
      nombre: formulario.nombre.value,
      apodo: formulario.apodo.value,
      edad: Number(formulario.edad.value),
      nacionalidad: formulario.nacionalidad.value,
      division: formulario.division.value,
      victorias: Number(formulario.victorias.value),
      derrotas: Number(formulario.derrotas.value),
      empates: Number(formulario.empates.value),
      kos: Number(formulario.kos.value),
      guardia: formulario.guardia.value,
      estado: formulario.estado.value,
    };

    const nuevaLista = [...boxeadores, nuevoBoxeador];
    guardarBoxeadores(nuevaLista);

    formulario.reset();
    setPagina("boxeadores");
  };

  const eliminarBoxeador = (id) => {
    const confirmar = window.confirm("¿Seguro que deseas eliminar este boxeador?");

    if (!confirmar) return;

    const nuevaLista = boxeadores.filter((boxeador) => boxeador.id !== id);
    guardarBoxeadores(nuevaLista);
  };

  const boxeadoresFiltrados = boxeadores.filter((boxeador) =>
    `${boxeador.nombre} ${boxeador.apodo} ${boxeador.nacionalidad}`
      .toLowerCase()
      .includes(busqueda.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <div className="logo" onClick={() => setPagina("inicio")}>
          <img src="/logo-ebox.png" alt="Logo E-Box" />
        </div>

        <nav className="nav">
          <button
            className={pagina === "inicio" ? "activo" : ""}
            onClick={() => setPagina("inicio")}
          >
            Inicio
          </button>

          <button
            className={pagina === "boxeadores" ? "activo" : ""}
            onClick={() => setPagina("boxeadores")}
          >
            Boxeadores
          </button>

          <button
            className={pagina === "registro" ? "activo" : ""}
            onClick={() => setPagina("registro")}
          >
            Registrar
          </button>
        </nav>

        <div className="buscador">
          <input
            type="text"
            placeholder="Buscar boxeador"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
      </header>

      <main className="contenido">
        {pagina === "inicio" && (
          <Inicio
            boxeadores={boxeadores.slice(0, 3)}
            verPerfil={verPerfil}
            setPagina={setPagina}
          />
        )}

        {pagina === "boxeadores" && (
          <ListaBoxeadores
            boxeadores={boxeadoresFiltrados}
            verPerfil={verPerfil}
            eliminarBoxeador={eliminarBoxeador}
          />
        )}

        {pagina === "perfil" && boxeadorSeleccionado && (
          <PerfilBoxeador
            boxeador={boxeadorSeleccionado}
            setPagina={setPagina}
          />
        )}

        {pagina === "registro" && (
          <RegistroBoxeador registrarBoxeador={registrarBoxeador} />
        )}
      </main>
    </div>
  );
}

function Inicio({ boxeadores, verPerfil, setPagina }) {
  return (
    <section>
      <div className="hero">
        <div>
          <span className="etiqueta">Sistema básico de boxeo</span>
          <h1>Bienvenido a E-Box</h1>
          <p>
            Consulta, registra y administra perfiles básicos de boxeadores de
            manera sencilla.
          </p>

          <button className="boton-principal" onClick={() => setPagina("boxeadores")}>
            Ver boxeadores
          </button>
        </div>
      </div>

      <div className="titulo-seccion">
        <h2>Boxeadores destacados</h2>
      </div>

      <div className="grid">
        {boxeadores.map((boxeador) => (
          <TarjetaBoxeador
            key={boxeador.id}
            boxeador={boxeador}
            verPerfil={verPerfil}
          />
        ))}
      </div>
    </section>
  );
}

function ListaBoxeadores({ boxeadores, verPerfil, eliminarBoxeador }) {
  return (
    <section>
      <div className="encabezado-pagina">
        <div>
          <h1>Boxeadores</h1>
          <p>Lista general de boxeadores registrados en E-Box.</p>
        </div>
      </div>

      {boxeadores.length === 0 ? (
        <div className="mensaje-vacio">
          No se encontraron boxeadores registrados.
        </div>
      ) : (
        <div className="grid">
          {boxeadores.map((boxeador) => (
            <TarjetaBoxeador
              key={boxeador.id}
              boxeador={boxeador}
              verPerfil={verPerfil}
              eliminarBoxeador={eliminarBoxeador}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function TarjetaBoxeador({ boxeador, verPerfil, eliminarBoxeador }) {
  return (
    <article className="tarjeta">
      <div className="foto-placeholder">
        <div className="silueta"></div>
      </div>

      <h3>{boxeador.nombre}</h3>

      <p className="apodo">“{boxeador.apodo}”</p>

      <p className="datos-cortos">
        {boxeador.nacionalidad} | {boxeador.division}
      </p>

      <div className="record">
        <span className="verde">{boxeador.victorias}</span>
        <span>-</span>
        <span className="rojo">{boxeador.derrotas}</span>
        <span>-</span>
        <span className="azul">{boxeador.empates}</span>
      </div>

      <div className="acciones">
        <button onClick={() => verPerfil(boxeador)}>Ver perfil</button>

        {eliminarBoxeador && (
          <button className="eliminar" onClick={() => eliminarBoxeador(boxeador.id)}>
            Eliminar
          </button>
        )}
      </div>
    </article>
  );
}

function PerfilBoxeador({ boxeador, setPagina }) {
  return (
    <section>
      <button className="boton-volver" onClick={() => setPagina("boxeadores")}>
        ← Volver a boxeadores
      </button>

      <div className="perfil">
        <div className="foto-grande">
          <div className="silueta-grande"></div>
        </div>

        <div className="info-perfil">
          <h1>
            {boxeador.nombre} <span>“{boxeador.apodo}”</span>
          </h1>

          <p className="pais">{boxeador.nacionalidad}</p>

          <div className="datos-perfil">
            <p><strong>División:</strong> {boxeador.division}</p>
            <p><strong>Edad:</strong> {boxeador.edad} años</p>
            <p><strong>Guardia:</strong> {boxeador.guardia}</p>
            <p><strong>Estado:</strong> {boxeador.estado}</p>
          </div>
        </div>

        <div className="estadisticas">
          <div className="estadistica">
            <span className="verde">{boxeador.victorias}</span>
            <p>Victorias</p>
          </div>

          <div className="estadistica">
            <span className="rojo">{boxeador.derrotas}</span>
            <p>Derrotas</p>
          </div>

          <div className="estadistica">
            <span className="azul">{boxeador.empates}</span>
            <p>Empates</p>
          </div>

          <div className="estadistica">
            <span className="dorado">{boxeador.kos}</span>
            <p>KOs</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function RegistroBoxeador({ registrarBoxeador }) {
  return (
    <section>
      <div className="encabezado-pagina">
        <div>
          <h1>Registrar boxeador</h1>
          <p>Captura los datos básicos del boxeador.</p>
        </div>
      </div>

      <form className="formulario" onSubmit={registrarBoxeador}>
        <div className="campo">
          <label>Nombre</label>
          <input name="nombre" type="text" required />
        </div>

        <div className="campo">
          <label>Apodo</label>
          <input name="apodo" type="text" required />
        </div>

        <div className="campo">
          <label>Edad</label>
          <input name="edad" type="number" required />
        </div>

        <div className="campo">
          <label>Nacionalidad</label>
          <input name="nacionalidad" type="text" required />
        </div>

        <div className="campo">
          <label>División</label>
          <input name="division" type="text" required />
        </div>

        <div className="campo">
          <label>Victorias</label>
          <input name="victorias" type="number" required />
        </div>

        <div className="campo">
          <label>Derrotas</label>
          <input name="derrotas" type="number" required />
        </div>

        <div className="campo">
          <label>Empates</label>
          <input name="empates" type="number" required />
        </div>

        <div className="campo">
          <label>KOs</label>
          <input name="kos" type="number" required />
        </div>

        <div className="campo">
          <label>Guardia</label>
          <select name="guardia" required>
            <option value="Ortodoxo">Ortodoxo</option>
            <option value="Zurdo">Zurdo</option>
          </select>
        </div>

        <div className="campo">
          <label>Estado</label>
          <select name="estado" required>
            <option value="Activo">Activo</option>
            <option value="Inactivo">Inactivo</option>
            <option value="Retirado">Retirado</option>
          </select>
        </div>

        <button className="boton-principal" type="submit">
          Guardar boxeador
        </button>
      </form>
    </section>
  );
}

export default App;