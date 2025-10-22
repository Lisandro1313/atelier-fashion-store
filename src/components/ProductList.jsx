import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import LoadingSpinner from './LoadingSpinner'
import './ProductList.css'

const ProductList = ({ products, loading, error }) => {
  const { addToCart } = useCart()

  if (loading) return <LoadingSpinner />
  if (error) return <div className="error-message">{error}</div>

  return (
    <div className="product-list-container">
      <div className="container">
        <h1>Nuestros Productos</h1>
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <Link to={`/product/${product.id}`} className="product-link">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="product-image"
                />
              </Link>
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-footer">
                  <span className="product-price">${product.price}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="add-to-cart-btn"
                  >
                    Agregar al Carrito
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductList