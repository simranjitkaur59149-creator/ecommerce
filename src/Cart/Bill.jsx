import { useCart } from "./CartProvider";
import Emptycart from "./Emptycart";
import "./cart.css";

export default function CartPage() {
  const { cartItems } = useCart();

  const total = cartItems.reduce(
    (sum, item) =>
      sum +
      item.product.price * item.qty
      //  +
      // (item.product.price * 18) / 100 * item.qty
      ,0
    
  );

  return (
    <div>
    

      {cartItems.length === 0 && <Emptycart/>}
    <table border="2px">
      <thead >
      {cartItems.length > 0 && (
    
        // <div className="cart-heading">
        <tr>
          <th>Product</th>
          <th>Title</th>
          <th>Price</th>
          <th>Rating</th>
          <th>Quantity</th>
          <th>Subtotal</th></tr>
        // </div>
      )}
</thead>
<tbody >
      {cartItems.map((item) => {
        const { product, qty } = item;
        // const gst = (product.price * 18) / 100 * qty;
        const subtotal = product.price * qty //+ gst;

        return (
          <tr key={product.id} >
            <img src={product.thumbnail} alt={product.title} />
            <td>{product.title}</td>
            <td>${product.price}</td>
            <td>{product.rating}</td>
            <td>{qty}</td>
            <td>${subtotal.toFixed(2)}</td>
          </tr>
        );
      })}

      {cartItems.length > 0 && (
        <tr style={{ textAlign: "right" }}>
         <td colSpan="6" style={{textAlign:"right",}}> Total Amount: ₹{total.toFixed(2)}</td>
        </tr>
      )}</tbody>
    </table></div>
  );
}








