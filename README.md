# TechStore - eCommerce React

Un proyecto de eCommerce desarrollado con React.js que incluye todas las funcionalidades básicas de una tienda en línea.

## 🚀 Características

### ✅ Requerimiento #1: Carrito de Compras

- ✅ Componente para listar productos disponibles
- ✅ Hook useState para manejar el estado del carrito
- ✅ Eventos de clic para agregar productos al carrito
- ✅ Componente del carrito con productos seleccionados
- ✅ Layout del eCommerce

### ✅ Requerimiento #2: Integración con API

- ✅ Simulación de API con productos mock
- ✅ Estados de carga y manejo de errores
- ✅ Gestión del estado con useState
- ✅ Diseño del eCommerce actualizado
- ✅ Manejo de efectos secundarios con useEffect
- ✅ Carrito completamente funcional

### ✅ Requerimiento #3: Rutas

- ✅ Implementación de rutas con React Router
- ✅ Estados de carga y manejo de errores
- ✅ Componente para cada sección
- ✅ Navegación entre productos

### ✅ Requerimiento #4: Rutas Dinámicas y Protegidas

- ✅ Rutas dinámicas para detalles de productos
- ✅ Interactividad completa
- ✅ Rutas protegidas para el carrito
- ✅ Navbar funcional

## 🛠️ Tecnologías Utilizadas

- **React 19** - Biblioteca de JavaScript para interfaces de usuario
- **React Router DOM** - Routing para aplicaciones React
- **Vite** - Herramienta de desarrollo rápida
- **CSS3** - Estilos modernos y responsivos

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Cart.jsx          # Carrito de compras
│   ├── Home.jsx          # Página de inicio
│   ├── Layout.jsx        # Layout principal
│   ├── LoadingSpinner.jsx # Indicador de carga
│   ├── Login.jsx         # Página de login
│   ├── Navbar.jsx        # Barra de navegación
│   ├── ProductDetail.jsx # Detalle del producto
│   ├── ProductList.jsx   # Lista de productos
│   └── ProtectedRoute.jsx # Rutas protegidas
├── context/
│   └── CartContext.js    # Contexto del carrito
├── App.jsx               # Componente principal
└── main.jsx              # Punto de entrada
```

## 🚦 Instalación y Uso

1. **Clonar o tener el proyecto**
2. **Instalar dependencias:**

   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**

   ```bash
   npm run dev
   ```

4. **Abrir en el navegador:**
   - La aplicación estará disponible en `http://localhost:5173`

## 📖 Funcionalidades

### 🏠 Página de Inicio

- Presentación de la tienda
- Características destacadas
- Navegación a productos

### 🛍️ Lista de Productos

- Catálogo de productos con imágenes
- Precios y descripciones
- Botón "Agregar al Carrito"
- Enlaces a detalles del producto

### 📱 Detalle del Producto

- Información completa del producto
- Imagen ampliada
- Características adicionales
- Precio con descuento simulado

### 🛒 Carrito de Compras

- Lista de productos agregados
- Control de cantidad (+/-)
- Eliminación de productos
- Cálculo de subtotal, impuestos y total
- Botón de proceder al pago
- Opción de vaciar carrito

### 🔐 Sistema de Autenticación

- Login simple (usuario: admin, contraseña: admin)
- Rutas protegidas
- Estado de autenticación persistente

### 🧭 Navegación

- Barra de navegación responsiva
- Contador de productos en el carrito
- Enlaces a todas las secciones

## 🎨 Diseño

- **Responsive Design** - Adaptable a dispositivos móviles
- **Colores modernos** - Paleta de colores profesional
- **Animaciones suaves** - Transiciones CSS
- **UI/UX intuitiva** - Fácil de usar

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter

## 📝 Credenciales de Prueba

Para acceder al carrito de compras:

- **Usuario:** admin
- **Contraseña:** admin

## 🤝 Contribución

Este es un proyecto educativo. Las contribuciones son bienvenidas para mejorar la funcionalidad y el diseño.

## 📄 Licencia

Este proyecto es de uso educativo y está disponible bajo la licencia MIT.

---

**Desarrollado con ❤️ usando React.js**

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
