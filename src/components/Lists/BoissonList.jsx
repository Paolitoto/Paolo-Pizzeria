import { boissons } from '../../data/boissons'
import ProductList from '../common/ProductList'

// Composant liste de boissons de la Famiglia
function BoissonList({ addToCart }) {
  return (
    <ProductList 
      products={boissons}
      title="Boissons de la Famiglia"
      addToCart={addToCart}
      sectionId="boissons"
    />
  )
}

export default BoissonList
