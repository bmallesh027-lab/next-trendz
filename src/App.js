import {Component} from 'react'
import {Route, Switch, Redirect} from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import ProductItemDetails from './components/ProductItemDetails'
import Cart from './components/Cart'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  //   TODO: Add your code for remove all cart items, increment cart item quantity, decrement cart item quantity, remove cart item

  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  removeCartItem = id => {
    const {cartList} = this.state
    const newCartList = cartList.filter(eachItem => eachItem.id !== id)
    this.setState({cartList: newCartList})
  }

  incrementCartItemQuantity = id => {
    this.setState(prevState => {
      const newCartList = prevState.cartList.map(eachItem => {
        if (eachItem.id === id) {
          const newQuantity = eachItem.quantity + 1
          const updatedItem = {
            ...eachItem,
            quantity: newQuantity,
          }
          return updatedItem
        }
        return eachItem
      })

      return {cartList: newCartList}
    })
  }

  decrementCartItemQuantity = id => {
    const {cartList} = this.state
    const validItem = cartList.find(eachItem => eachItem.id === id)
    const itemQuantity = validItem.quantity

    if (itemQuantity > 1) {
      this.setState(prevState => {
        const newCartList = prevState.cartList.map(eachItem => {
          if (eachItem.id === id) {
            const newQuantity = eachItem.quantity - 1
            const updatedItem = {
              ...eachItem,
              quantity: newQuantity,
            }
            return updatedItem
          }
          return eachItem
        })

        return {cartList: newCartList}
      })
    } else {
      this.removeCartItem(id)
    }
  }

  addCartItem = product => {
    const {cartList} = this.state
    const existedOrnot = cartList.find(eachItem => eachItem.id === product.id)
    if (existedOrnot === undefined) {
      this.setState(prevState => ({cartList: [...prevState.cartList, product]}))
    } else {
      this.setState(prevState => {
        const newCartList = prevState.cartList.map(eachItem => {
          if (eachItem.id === product.id) {
            const newQuantity = eachItem.quantity + product.quantity
            const updatedItem = {
              ...eachItem,
              quantity: newQuantity,
            }
            return updatedItem
          }
          return eachItem
        })

        return {cartList: newCartList}
      })
    }
    //   TODO: Update the code here to implement addCartItem
  }

  render() {
    const {cartList} = this.state

    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          removeAllCartItems: this.removeAllCartItems,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/products" component={Products} />
          <ProtectedRoute
            exact
            path="/products/:id"
            component={ProductItemDetails}
          />
          <ProtectedRoute exact path="/cart" component={Cart} />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="not-found" />
        </Switch>
      </CartContext.Provider>
    )
  }
}

export default App
