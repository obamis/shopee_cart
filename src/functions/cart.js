import { sumItensValue } from './calculateItems.js'

let cartAmount = 0;
const cart = []

export const addItensToCart = (name, quantity, price) => {
  // price = price
  console.log(`Item ${name} adicionado ao carrinho!`)
  cart.push({ name, quantity })
  cartAmount += sumItensValue(price, quantity)

}

export const removeItensFromCart = (name, quantity, price) => {

  const itemOnCart = cart.find(itemCart => itemCart.name === name)
  if (!itemOnCart) return console.log("Item não encontrado no carrinho")
  if (itemOnCart.quantity < quantity) return console.log("Quantidade a remover maior que a quantidade no carrinho, carrinho sem alteração")

  itemOnCart.quantity -= quantity
  if (itemOnCart.quantity === 0)
    cart = cart.filter(cartItem => cartItem.name !== name)

  console.log(`Item ${name} removido do carrinho!`)
  cartAmount -= sumItensValue(price, quantity)

}

export const getCart = () => {
  console.log(">>>>>>>>>>")
  console.log(cart, cartAmount.toFixed(2))
  console.log(">>>>>>>>>>")
}

