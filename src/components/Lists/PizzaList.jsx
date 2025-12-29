import { pizzas } from '../../data/pizza'
import ProductList from '../common/ProductList'

// Composant liste de pizzas de la Famiglia
function PizzaList({ addToCart }) {
  return (
    <ProductList 
      products={pizzas}
      title="Pizzas de la Famiglia"
      addToCart={addToCart}
      sectionId="menu"
    />
  )
}

export default PizzaList
