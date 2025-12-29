function ProductCard({ product, onClick, addToCart }) {
  const handleCardClick = (e) => {
    if (!e.target.classList.contains('order-product-btn')) {
      onClick()
    }
  }

  const handleOrder = (e) => {
    e.stopPropagation()
    addToCart(product)
  }

  return (
    <div className="product-card" onClick={handleCardClick}>
      <h3 className="product-name">{product.name}</h3>
      {product.image && (
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>
      )}
      <div className="product-footer">
        {product.phrase && (
          <p className="product-phrase">{product.phrase}</p>
        )}
        <button className="order-product-btn" onClick={handleOrder}>
          Commander - {product.price}
        </button>
      </div>
    </div>
  )
}

export default ProductCard
