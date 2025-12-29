import { useState } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import ContactPage from './pages/ContactPage'
import CartPage from './pages/CartPage'
import useCart from './hooks/useCart'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  
  const { cartItems, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = useCart()

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />
      case 'menu':
        return <MenuPage addToCart={addToCart} />
      case 'contact':
        return <ContactPage />
      case 'cart':
        return <CartPage 
          cartItems={cartItems} 
          removeFromCart={removeFromCart} 
          increaseQuantity={increaseQuantity}
          decreaseQuantity={decreaseQuantity}
          clearCart={clearCart} 
        />
      default:
        return <HomePage setCurrentPage={setCurrentPage} />
    }
  }

  return (
    <>
      <Navbar 
        cartCount={cartItems.reduce((total, item) => total + item.quantity, 0)} 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
      />
      {renderPage()}
      <Footer />
    </>
  )
}

export default App
