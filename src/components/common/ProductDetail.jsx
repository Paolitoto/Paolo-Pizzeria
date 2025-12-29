function ProductDetail({ product, onClose, addToCart }) {
  if (!product) return null

  return (
    <div className="product-detail-overlay" onClick={onClose}>
      <div className="product-detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <div className="product-detail-content">
          {product.image && (
            <div className="product-image-large">
              <img src={product.image} alt={product.name} />
            </div>
          )}
          <h2>{product.name}</h2>
          {product.ingredients && (
            <p className="product-ingredients"><strong>Ingrédients :</strong> {product.ingredients}</p>
          )}
          {product.phrase && (
            <p className="product-phrase">"{product.phrase}"</p>
          )}
          <p className="product-price-large">{product.price}</p>
          <button className="add-to-cart-btn" onClick={() => {
            addToCart(product)
            onClose()
          }}>
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
