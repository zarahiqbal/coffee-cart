import { useContext } from "react";
import { useNavigate } from 'react-router-dom';
import { CartContext, DispatchContext } from "./Context";

function CartItems() {
  const navigate = useNavigate();
    function goToMenu(){
      navigate('/');
    }
  const cart = useContext(CartContext);
  const dispatch = useContext(DispatchContext);
  const total=cart.length>0 ? cart.reduce((sum,item)=>sum+(item.Quantity),0) : 0;
  const totals =
    cart.length > 0
      ? cart.reduce((sum, item) => { return sum + item.Price * item.Quantity}, 0)
      : 0;
  return (
    <>
    <nav
        style={{
          height: "20%",
        }}
      >
        <button onClick={goToMenu}>Menu</button>
        <button>Cart ({total})</button>
      </nav>
      <hr style={{ border: "3px solid rgb(36, 0, 0)" }} />
      <h1>CART ({total})</h1>
      {cart.length < 1 && <h1>Cart empty, please add some coffee</h1>}
      {cart.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price x Quantity</th>
              <th></th>
              <th>Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item, index) => (
              <tr className="tr" key={item.id}>
                <td>{item.Name}</td>
                <td>
                  ${item.Price} x {item.Quantity}
                </td>
                <td>
                  <button
                    className="b1"
                    onClick={() => dispatch({ type: "increment", id: item.id })}
                  >
                    +
                  </button>
                  <button
                    className="b1"
                    onClick={() => {
                      item.Quantity < 2
                        ? dispatch({ type: "remove", id: item.id })
                        : dispatch({ type: "decrement", id: item.id });
                    }}
                  >
                    -
                  </button>
                </td>
                <td>${item.Price * item.Quantity}</td>
                <td>
                  <button
                    className="cross"
                    key={index}
                    onClick={() => dispatch({ type: "remove", id: item.id })}
                  >
                    X
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
            <div className="total">Total : ${totals}</div>

    </>
  );
}
export default CartItems;
