import { useCart } from '../context/CartContext'
import './Cart.css'

const Cart = () => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getCartTotal 
  } = useCart()

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <div className="container">
          <h1>Tu Carrito</h1>
          <div className="empty-cart">
            <p>Tu carrito está vacío</p>
            <a href="/products" className="continue-shopping">
              Continuar Comprando
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-container">
      <div className="container">
        <h1>Tu Carrito</h1>
        
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="cart-item-image"
                />
                
                <div className="cart-item-info">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">${item.price}</p>
                </div>
                
                <div className="cart-item-controls">
                  <div className="quantity-controls">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                  
                  <div className="cart-item-total">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                  
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="remove-btn"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="cart-summary">
            <div className="summary-card">
              <h3>Resumen del Pedido</h3>
              
              <div className="summary-line">
                <span>Subtotal:</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              
              <div className="summary-line">
                <span>Envío:</span>
                <span>Gratis</span>
              </div>
              
              <div className="summary-line">
                <span>Impuestos:</span>
                <span>${(getCartTotal() * 0.21).toFixed(2)}</span>
              </div>
              
              <div className="summary-total">
                <span>Total:</span>
                <span>${(getCartTotal() * 1.21).toFixed(2)}</span>
              </div>
              
              <button className="checkout-btn">
                Proceder al Pago
              </button>
              
              <button 
                onClick={clearCart}
                className="clear-cart-btn"
              >
                Vaciar Carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart