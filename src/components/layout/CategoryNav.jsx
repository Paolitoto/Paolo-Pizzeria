function CategoryNav() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      const offset = 80 // Hauteur de la navbar
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <div className="category-nav">
      <div className="category-nav-container">
        <button 
          className="category-btn pizza-btn" 
          onClick={() => scrollToSection('menu')}
        >
          <span className="category-name">Pizzas</span>
        </button>
        
        <button 
          className="category-btn boisson-btn" 
          onClick={() => scrollToSection('boissons')}
        >
          <span className="category-name">Boissons</span>
        </button>
        
        <button 
          className="category-btn dessert-btn" 
          onClick={() => scrollToSection('desserts')}
        >
          <span className="category-name">Desserts</span>
        </button>
      </div>
    </div>
  )
}

export default CategoryNav
