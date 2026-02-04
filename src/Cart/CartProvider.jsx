import { createContext,  useContext,  useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    if (product.stock === 0) return "Out of stock";

    setCartItems((prev) => {
      const exists = prev.find(item => item.product.id === product.id);//if added product id is equal to previous added product id 

      if (exists) {
        return prev.map(item =>
          item.product.id === product.id//if added product id is equal to previous added product id 
            ? { ...item, qty: item.qty + 1 }//then  increase the quantity 1 by 1
            : item
        );
      }

      return [...prev, { product, qty: 1 }]; //if condition is not true then return previous added other products using ...prev and add new product and qty
    });
  };

  const cartCount = cartItems.reduce((total, item) => total + item.qty, 0); //here cartItems uses the reduce method to determine the price

  return (
    <CartContext.Provider value={{ cartItems, addToCart, cartCount }}>
      {children}
    </CartContext.Provider>
  );
}
export const useCart = () => useContext(CartContext);
