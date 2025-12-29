function CartPage({ cartItems, removeFromCart, increaseQuantity, decreaseQuantity, clearCart }) {
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace('€', '').replace(',', '.'))
      return total + (price * item.quantity)
    }, 0).toFixed(2)
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Votre Panier</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Votre panier est vide</p>
            <p className="empty-cart-message">Ajoutez des produits depuis le menu !</p>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  {item.image && (
                    <div className="cart-item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                  )}
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    {item.ingredients && (
                      <p className="cart-item-description">{item.ingredients}</p>
                    )}
                  </div>
                  <div className="cart-item-quantity">
                    <button 
                      className="quantity-btn" 
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      className="quantity-btn" 
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>
                  <div className="cart-item-price">
                    <span className="price">{item.price}</span>
                    <span className="subtotal">
                      {(parseFloat(item.price.replace('€', '').replace(',', '.')) * item.quantity).toFixed(2)}€
                    </span>
                    <button 
                      className="remove-btn" 
                      onClick={() => removeFromCart(item.id)}
                    >
                      Retirer
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="cart-total">
                <span className="total-label">Total :</span>
                <span className="total-price">{calculateTotal()}€</span>
              </div>
              <div className="cart-actions">
                <button className="clear-cart-btn" onClick={clearCart}>
                  Vider le panier
                </button>
                <button className="checkout-btn">
                  Commander
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default CartPage
