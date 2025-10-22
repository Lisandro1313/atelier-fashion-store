import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { CartContext } from './context/CartContext'
import './App.css'
import Navbar from './components/Navbar'
import Layout from './components/Layout'
import ProductList from './components/ProductList'
import Cart from './components/Cart'
import ProductDetail from './components/ProductDetail'
import Home from './components/Home'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './components/Login'

function App() {
  const [cartItems, setCartItems] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Simulamos una API de productos
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        // Simulamos una llamada a API
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const mockProducts = [
          {
            id: 1,
            name: "Vestido Midi Elegante",
            price: 89,
            image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop&crop=center",
            description: "Vestido midi de seda con corte clásico y elegante",
            category: "vestidos"
          },
          {
            id: 2,
            name: "Blazer Estructurado",
            price: 129,
            image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop&crop=center",
            description: "Blazer de líneas limpias con corte perfecto",
            category: "chaquetas"
          },
          {
            id: 3,
            name: "Camisa de Seda",
            price: 75,
            image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=500&fit=crop&crop=center",
            description: "Camisa de seda natural con caída fluida",
            category: "camisas"
          },
          {
            id: 4,
            name: "Pantalón Wide Leg",
            price: 95,
            image: "https://images.unsplash.com/photo-1594633313593-bab3ace6329c?w=400&h=500&fit=crop&crop=center",
            description: "Pantalón de pierna ancha en tela premium",
            category: "pantalones"
          },
          {
            id: 5,
            name: "Abrigo de Lana",
            price: 199,
            image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=500&fit=crop&crop=center",
            description: "Abrigo de lana virgen con diseño minimalista",
            category: "abrigos"
          },
          {
            id: 6,
            name: "Falda Plisada",
            price: 69,
            image: "https://images.unsplash.com/photo-1583496661160-fb5886a13d77?w=400&h=500&fit=crop&crop=center",
            description: "Falda midi plisada con movimiento elegante",
            category: "faldas"
          }
        ]
        
        setProducts(mockProducts)
        setError(null)
      } catch (error) {
        setError('Error al cargar los productos: ' + error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  // Funciones del carrito
  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id)
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      } else {
        return [...prevItems, { ...product, quantity: 1 }]
      }
    })
  }

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === productId ? { ...item, quantity } : item
        )
      )
    }
  }

  const clearCart = () => {
    setCartItems([])
  }

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  const cartContextValue = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount
  }

  const login = () => {
    setIsAuthenticated(true)
  }

  const logout = () => {
    setIsAuthenticated(false)
  }

  return (
    <CartContext.Provider value={cartContextValue}>
      <Router>
        <Layout>
          <Navbar isAuthenticated={isAuthenticated} logout={logout} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login login={login} />} />
            <Route 
              path="/products" 
              element={
                <ProductList 
                  products={products} 
                  loading={loading} 
                  error={error} 
                />
              } 
            />
            <Route 
              path="/product/:id" 
              element={<ProductDetail products={products} />} 
            />
            <Route 
              path="/cart" 
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <Cart />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </Layout>
      </Router>
    </CartContext.Provider>
  )
}

export default App
