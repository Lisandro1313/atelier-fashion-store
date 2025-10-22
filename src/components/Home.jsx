import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1>ATELIER</h1>
          <p>Moda Contemporánea</p>
          <p>Piezas únicas para la mujer moderna</p>
          <Link to="/products" className="cta-button">
            Ver Productos
          </Link>
        </div>
      </div>
      
      <div className="features-section">
        <div className="container">
          <h2>Nuestra Filosofía</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Diseño Único</h3>
              <p>Cada pieza es cuidadosamente seleccionada por su diseño excepcional</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌿</div>
              <h3>Materiales Premium</h3>
              <p>Utilizamos solo las mejores telas y materiales sostenibles</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Atención al Detalle</h3>
              <p>Cada prenda refleja nuestra pasión por la perfección</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">�</div>
              <h3>Estilo Atemporal</h3>
              <p>Prendas que trascienden las tendencias y perduran en el tiempo</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home