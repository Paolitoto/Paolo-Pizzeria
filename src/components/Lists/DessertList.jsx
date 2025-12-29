import { desserts } from '../../data/desserts'
import ProductList from '../common/ProductList'

// Composant liste de desserts de la Famiglia
function DessertList({ addToCart }) {
  return (
    <ProductList 
      products={desserts}
      title="Desserts de la Famiglia"
      addToCart={addToCart}
      sectionId="desserts"
    />
  )
}

export default DessertList
