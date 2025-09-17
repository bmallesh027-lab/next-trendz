// Write your code here
import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const priceList = cartList.map(
        eachItem => eachItem.price * eachItem.quantity,
      )
      let sum = 0

      priceList.forEach(currentValue => {
        sum += currentValue
      })

      const cartLength = cartList.length

      return (
        <div className="cart-summary-bg-container">
          <h1 className="order-total-heading">
            Order Total: <span className="order-sum">{sum}/-</span>
          </h1>
          <p className="item-in-cart-total">{cartLength} items in cart</p>
          <button type="button" className="checkout-now-btn">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
