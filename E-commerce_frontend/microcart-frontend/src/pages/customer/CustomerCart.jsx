import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty
} from "../../redux/cartSlice";
import { useState } from "react";
import { createOrder } from "../../api/orderApi";
import { clearCart } from "../../redux/cartSlice";

export default function CustomerCart() {

  const dispatch = useDispatch();

  const cartItems = useSelector(
    state => state.cart.items
  );

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );
    const [customer, setCustomer] = useState({
      customerName: localStorage.getItem("name") || "",
      customerEmail: localStorage.getItem("email") || "",
      customerPhone: "",
      deliveryAddress: "",
    });

    const handleCheckout = async () => {

      if (
        !customer.customerName ||
        !customer.customerEmail ||
        !customer.customerPhone ||
        !customer.deliveryAddress
      ) {
        alert("Please fill all details");
        return;
      }

      const orderData = {
        customerName: customer.customerName,
        customerEmail: customer.customerEmail,
        customerPhone: customer.customerPhone,
        deliveryAddress: customer.deliveryAddress,

        items: cartItems.map(item => ({
          productId: item.id,
          productName: item.name,
          quantity: item.quantity,
          price: item.price
        })),

        totalAmount: total
      };
      try {


        await createOrder(orderData);

        alert("Order placed successfully!");
        dispatch(clearCart());
        setShowCheckout(false);

      } catch (error) {

        console.log(error);

        alert("Failed to place order");

      }
    };
    const [showCheckout, setShowCheckout] = useState(false);

  return (
    <section className="cartPage">

      <div className="cartHeader">
        <p className="eyebrow">CUSTOMER CART</p>
        <h1>My Shopping Cart</h1>
      </div>

      {cartItems.length === 0 ? (
        <div className="emptyCart">
          <h2>Your cart is empty</h2>
          <p>Add products from the shop page.</p>
        </div>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cartCard" key={item.id}>

              <div className="cartLeft">

                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="cartImage"
                />

                <div className="cartInfo">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                </div>

              </div>

              <div className="cartActions">

                <button
                  className="qtyBtn"
                  onClick={() =>
                    dispatch(decreaseQty(item.id))
                  }
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  className="qtyBtn"
                  onClick={() =>
                    dispatch(increaseQty(item.id))
                  }
                >
                  +
                </button>

                <button
                  className="removeBtn"
                  onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }
                >
                  Remove
                </button>

              </div>

            </div>
          ))}

          <div className="cartSummary">

            <h2>Total Amount: ₹{total}</h2>

            <button
              className="checkoutBtn"
              onClick={() => setShowCheckout(true)}
            >
              Place Order
            </button>
          </div>
        </>
      )}
        {showCheckout && (
          <div className="checkoutOverlay">

            <div className="checkoutModal">

              <button
                className="closeModalBtn"
                onClick={() => setShowCheckout(false)}
              >
                ×
              </button>

              <p className="eyebrow">
                CHECKOUT DETAILS
              </p>

              <h2>Complete your order</h2>

              <input
                className="checkoutInput"
                placeholder="Full Name"
                value={customer.customerName}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    customerName: e.target.value,
                  })
                }
              />

              <input
                className="checkoutInput"
                placeholder="Email"
                value={customer.customerEmail}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    customerEmail: e.target.value,
                  })
                }
              />

              <input
                className="checkoutInput"
                placeholder="Phone Number"
                value={customer.customerPhone}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    customerPhone: e.target.value,
                  })
                }
              />

              <textarea
                className="checkoutTextarea"
                placeholder="Delivery Address"
                value={customer.deliveryAddress}
                onChange={(e) =>
                  setCustomer({
                    ...customer,
                    deliveryAddress: e.target.value,
                  })
                }
              />

              <div className="checkoutTotal">
                Total: ₹{total}
              </div>
              <h3>Order Summary</h3>

              {cartItems.map(item => (
                <div key={item.id}>
                  {item.name} × {item.quantity}
                </div>
              ))}

              <h2>Total: ₹{total}</h2>

              <button
                className="confirmOrderBtn"
                onClick={handleCheckout}
              >
                Confirm Order
              </button>

            </div>

          </div>
        )}

    </section>
  );
}