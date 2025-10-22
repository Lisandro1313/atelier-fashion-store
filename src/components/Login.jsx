import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import './Login.css'

const Login = ({ login }) => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  })
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulamos un login simple
    if (credentials.username === 'admin' && credentials.password === 'admin') {
      login()
      setIsLoggedIn(true)
    } else {
      alert('Credenciales incorrectas. Use: admin/admin')
    }
  }

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    })
  }

  if (isLoggedIn) {
    return <Navigate to="/cart" replace />
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Iniciar Sesión</h2>
        <p className="login-subtitle">Accede a tu cuenta para ver el carrito</p>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Usuario:</label>
            <input
              type="text"
              id="username"
              name="username"
              value={credentials.username}
              onChange={handleChange}
              required
              className="form-input"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Contraseña:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              required
              className="form-input"
            />
          </div>
          
          <button type="submit" className="login-btn">
            Iniciar Sesión
          </button>
        </form>
        
        <div className="demo-credentials">
          <p><strong>Credenciales de prueba:</strong></p>
          <p>Usuario: admin</p>
          <p>Contraseña: admin</p>
        </div>
      </div>
    </div>
  )
}

export default Login