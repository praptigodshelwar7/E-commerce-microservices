import { useEffect, useState } from "react";
import { getCustomerProducts } from "../../api/customerApi";
import { createOrder } from "../../api/orderApi";
import { ShoppingBag } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartSlice";

export default function CustomerProducts() {
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();
  const [quantities, setQuantities] = useState({});


  const loadProducts = async () => {
    const res = await getCustomerProducts();
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleQuantityChange = (productId, value) => {
    setQuantities({
      ...quantities,
      [productId]: Number(value),
    });
  };

  const handlePlaceOrder = async (product) => {
    const quantity = Number(quantities[product.id] || 1);

    if (
      !customer.customerName ||
      !customer.customerEmail ||
      !customer.customerPhone ||
      !customer.deliveryAddress
    ) {
      alert("Please fill all customer details");
      return;
    }

    const orderData = {
      customerName: customer.customerName,
      customerEmail: customer.customerEmail,
      customerPhone: customer.customerPhone,
      deliveryAddress: customer.deliveryAddress,
      productId: product.id,
      productName: product.name,
      quantity,
      totalPrice: product.price * quantity,
    };

    try {
      await createOrder(orderData);
      alert("Order placed successfully!");
      setShowCheckout(false);
      setSelectedProduct(null);
      loadProducts();
    } catch (error) {
      console.log("Order error:", error.response?.data);
      alert("Order failed. Check stock or backend.");
    }
  };


  return (
    <section className="productsPage">
      <div className="pageTop">
        <div>
          <p className="eyebrow">Genzyfy Store</p>
          <h1>Shop Products</h1>
          <p>Choose your favourite product and place your order.</p>
        </div>
      </div>


      <div className="productGrid">
        {products.map((p) => (
          <div className="productCard" key={p.id}>
            <div className="imageWrap">
              <img
                src={p.imageUrl}
                alt={p.name}
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/300";
                }}
              />
              <span className="categoryTag">{p.category}</span>
            </div>

            <div className="productInfo">
              <h3>{p.name}</h3>
              <p>{p.description}</p>

              <div className="priceRow">
                <span className="price">₹{p.price}</span>
              </div>

              <div className="customerOrderBox">
                <input
                  type="number"
                  min="1"
                  value={quantities[p.id] || 1}
                  onChange={(e) => handleQuantityChange(p.id, e.target.value)}
                />


                <button
                  className="addCartBtn"
                  onClick={() => dispatch(addToCart(p))}
                >
                  Add To Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}