import { useEffect, useState } from "react";
import { deleteOrder, getOrders, updateOrderStatus } from "../api/orderApi";
import { PackageCheck, Trash2, RefreshCcw } from "lucide-react";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    const res = await getOrders();

    console.log("Orders Response:", res.data);

    setOrders(
      Array.isArray(res.data)
        ? res.data
        : []
    );
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (id, status) => {
    await updateOrderStatus(id, status);
    loadOrders();
  };

  const handleDelete = async (id) => {
    await deleteOrder(id);
    loadOrders();
  };
console.log(orders);

  return (
    <section className="ordersPage">
      <div className="pageTop">
        <div>
          <p className="eyebrow">Order Management</p>
          <h1>Customer Orders</h1>
          <p>View, update and manage all orders from Order Service.</p>
        </div>

        <button className="refreshBtn" onClick={loadOrders}>
          <RefreshCcw size={17} /> Refresh
        </button>
      </div>

      <div className="ordersGrid">
        {orders.map((order) => (
          <div className="orderCard" key={order.id}>
            <div className="orderTop">
              <div>
                <h3>Order #{order.id}</h3>
                <p>{order.customerName}</p>
              </div>

              <span className={`statusBadge ${order.status?.toLowerCase()}`}>
                {order.status}
              </span>
            </div>

            <div className="orderDetails">
              <p><b>Email:</b> {order.customerEmail}</p>
              <p><b>Phone:</b> {order.customerPhone}</p>
              <p><b>Address:</b> {order.deliveryAddress}</p>

              <p><b>Total Amount:</b> ₹{order.totalAmount}</p>

              <div className="orderItems">
                <b>Products:</b>

                {order.items?.map(item => (
                  <div key={item.id}>
                    {item.productName}
                    {" x "}
                    {item.quantity}
                    {" = ₹"}
                    {item.price * item.quantity}
                  </div>
                ))}
              </div>
            </div>

            <div className="orderActions">
              <select
                value={order.status}
                onChange={(e) => handleStatusChange(order.id, e.target.value)}
              >
                <option value="PLACED">PLACED</option>
                <option value="CONFIRMED">CONFIRMED</option>
                <option value="SHIPPED">SHIPPED</option>
                <option value="DELIVERED">DELIVERED</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>

              <button onClick={() => handleDelete(order.id)}>
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {orders.length === 0 && (
        <div className="emptyBox">
          <PackageCheck size={42} />
          <h3>No orders found</h3>
          <p>Create an order from Postman and it will appear here.</p>
        </div>
      )}
    </section>
  );
}