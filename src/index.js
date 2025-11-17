import { addItensToCart, getCart, removeItensFromCart } from "./functions/cart.js";
const items = [
  { name: "Laptop", price: 3000 },
  { name: "Mouse", price: 150 },
  { name: "Keyboard", price: 200 },
];

addItensToCart("Laptop", 3, 3000);
addItensToCart("Mouse", 3, 150);
getCart();
removeItensFromCart("Laptop", 1, 3000);
getCart();
removeItensFromCart("Mouse", 5, 150);

getCart();



// viewCart();

// total = (removeItensFromCart({ item: { name: "Laptop", quantity: 1 }, cartAmount })).cartAmount;
// viewCart();
