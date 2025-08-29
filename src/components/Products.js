import { useNavigate } from 'react-router-dom';
import { useContext } from "react";
import { CartContext, DispatchContext } from "./Context";
const ProductList = [
  { id: 1, Name: "Espresso", Price: "3" },
  { id: 2, Name: "Cappuccino", Price: " 3.5" },
  { id: 3, Name: "Latte", Price: "4" },
  { id: 4, Name: "Flat White", Price: "4" },
  { id: 5, Name: "Long Black", Price: "3.5" },
  { id: 6, Name: "Mocha", Price: " 4" },
  { id: 7, Name: "Hot Chocolate", Price: " 4" },
  { id: 8, Name: "Chai Latte", Price: " 4" },
  { id: 9, Name: "Americano", Price: " 3" },
];

function Product() {
  const navigate = useNavigate();
  function goToCart(){
    navigate('/CartItems');
  }
  const dispatch = useContext(DispatchContext);
  const cart = useContext(CartContext);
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
        <button>Menu</button>
        <button onClick={goToCart}>Cart ({total})</button>
      </nav>
      <hr style={{ border: "3px solid rgb(36, 0, 0)" }} />
      <div className="c1">
        {ProductList.map((list) => (
          <div key={list.id} className="container">
            <h2>{list.Name}</h2>
            <p>Price : $ {list.Price}</p>
            <button
              className="b1"
              onClick={() =>
                dispatch({
                  type: "add",
                  id: list.id,
                  Name: list.Name,
                  Price: list.Price,
                })
              }
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
      <div className="total">Total : ${totals}</div>
    </>
  );
}

export default Product;
