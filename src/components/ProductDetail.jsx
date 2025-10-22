import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './ProductDetail.css'

const ProductDetail = ({ products }) => {
  const { id } = useParams()
  const { addToCart } = useCart()
  
  const product = products.find(p => p.id === parseInt(id))

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Producto no encontrado</h2>
        <Link to="/products" className="back-link">
          ← Volver a productos
        </Link>
      </div>
    )
  }

  return (
    <div className="product-detail-container">
      <div className="container">
        <Link to="/products" className="back-link">
          ← Volver a productos
        </Link>
        
        <div className="product-detail">
          <div className="product-image-section">
            <img 
              src={product.image} 
              alt={product.name}
              className="detail-image"
            />
          </div>
          
          <div className="product-info-section">
            <h1 className="product-title">{product.name}</h1>
            <p className="product-category">Categoría: {product.category}</p>
            <p className="product-description">{product.description}</p>
            
            <div className="product-features">
              <h3>Características:</h3>
              <ul>
                <li>Garantía de 1 año</li>
                <li>Envío gratuito</li>
                <li>Devolución en 30 días</li>
                <li>Soporte técnico incluido</li>
              </ul>
            </div>
            
            <div className="product-purchase">
              <div className="price-section">
                <span className="current-price">${product.price}</span>
                <span className="old-price">${product.price + 100}</span>
              </div>
              
              <button 
                onClick={() => addToCart(product)}
                className="add-to-cart-detail-btn"
              >
                Agregar al Carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail