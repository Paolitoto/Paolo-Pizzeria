import { useState } from 'react'
import ProductCard from './ProductCard'
import ProductDetail from './ProductDetail'
 

// Composant réutilisable pour afficher une liste de produits
function ProductList({ products, title, addToCart, sectionId }) {
  const [selectedProduct, setSelectedProduct] = useState(null)

  return (
    <>
      <section className="product-section" id={sectionId}>
        <h2>{title}</h2>
        
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={() => setSelectedProduct(product)}
              addToCart={addToCart}
            />
          ))}
        </div>
      </section>
      
      <ProductDetail 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)}
        addToCart={addToCart}
      />
    </>
  )
}

export default ProductList
