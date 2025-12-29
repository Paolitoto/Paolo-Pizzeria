import CategoryNav from '../components/layout/CategoryNav'
import PizzaList from '../components/Lists/PizzaList'
import BoissonList from '../components/Lists/BoissonList'
import DessertList from '../components/Lists/DessertList'

function MenuPage({ addToCart }) {
  return (
    <div className="menu-page">
      <CategoryNav />
      <PizzaList addToCart={addToCart} />
      <BoissonList addToCart={addToCart} />
      <DessertList addToCart={addToCart} />
    </div>
  )
}

export default MenuPage
