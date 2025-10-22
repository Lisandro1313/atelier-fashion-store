import './Layout.css'

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <div className="footer-container">
          <p>&copy; 2024 ATELIER. Todos los derechos reservados.</p>
          <p>Moda Contemporánea - eCommerce React</p>
        </div>
      </footer>
    </div>
  )
}

export default Layout