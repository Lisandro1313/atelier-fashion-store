import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Navbar.css'

const Navbar = ({ isAuthenticated, logout }) => {
  const { getCartItemsCount } = useCart()

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          ATELIER
        </Link>
        
        <div className="navbar-menu">
          <Link to="/" className="navbar-item">
            Inicio
          </Link>
          <Link to="/products" className="navbar-item">
            Productos
          </Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/cart" className="navbar-item cart-link">
                🛒 Carrito ({getCartItemsCount()})
              </Link>
              <button onClick={logout} className="navbar-item logout-btn">
                Cerrar Sesión
              </button>
            </>
          ) : (
            <Link to="/login" className="navbar-item">
              Iniciar Sesión
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar