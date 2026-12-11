
import ListaEntrenamientos from './components/ListaEntrenamientos'
import MiProgreso from './components/MiProgreso'
import Sidebar from './components/Sidebar'
import './App.css'

function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="contenedor" id="inicio">
        <header className="encabezado">
          <h1>FIT TRACK</h1>
          <p>
            Organiza y consulta tus entrenamientos en un solo lugar.
          </p>
        </header>

        <section
          id="entrenamientos"
          aria-labelledby="titulo-entrenamientos"
        >
          <h2 id="titulo-entrenamientos">
            Entrenamientos disponibles
          </h2>

          <p>
            Explora rutinas de cardio, fuerza y flexibilidad
            para alcanzar tus objetivos.
          </p>

          <ListaEntrenamientos />
        </section>

        <MiProgreso />
      </main>
    </div>
  )
}

export default App
