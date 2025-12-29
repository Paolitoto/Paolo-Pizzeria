import { useState } from 'react'
import menuIcon from '../../assets/images/icons/menu_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg'
import closeIcon from '../../assets/images/icons/close_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg'

function Navbar({ cartCount, currentPage, setCurrentPage }) {
  const [isOpen, setIsOpen] = useState(false)

  const handleNavigation = (page) => {
    setCurrentPage(page)
    setIsOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <button className={`burger-menu ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
          <img src={isOpen ? closeIcon : menuIcon} alt={isOpen ? "Fermer" : "Menu"} />
        </button>

        <div className="logo" onClick={() => handleNavigation('home')} style={{ cursor: 'pointer' }}>
          <h2>OSTERIA PAOLO</h2>
        </div>
        
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <ul className="nav-links">
            <li>
              <button 
                className={currentPage === 'home' ? 'active' : ''} 
                onClick={() => handleNavigation('home')}
              >
                Accueil
              </button>
            </li>
            <li>
              <button 
                className={currentPage === 'menu' ? 'active' : ''} 
                onClick={() => handleNavigation('menu')}
              >
                Menu
              </button>
            </li>
            <li>
              <button 
                className={currentPage === 'contact' ? 'active' : ''} 
                onClick={() => handleNavigation('contact')}
              >
                a Propos
              </button>
            </li>
          </ul>
        </div>

        <div className="cart" onClick={() => handleNavigation('cart')} style={{ cursor: 'pointer' }}>
          <span className="cart-icon">Panier</span>
          <span className="cart-count">{cartCount}</span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
