import { useEffect, useState } from "react";
import {
  getInventory,
  createInventory,
  increaseStock,
  decreaseStock,
  deleteInventory
} from "../api/inventoryApi";
import { Boxes, Plus, Minus, Trash2, RefreshCcw, AlertTriangle } from "lucide-react";

export default function AdminInventory() {
  const [inventory, setInventory] = useState([]);
  const [form, setForm] = useState({
    productId: "",
    productName: "",
    quantity: "",
    lowStockThreshold: ""
  });

  const loadInventory = async () => {
    try {
      const res = await getInventory();
      console.log("Inventory data:", res.data);
      setInventory(res.data);
    } catch (error) {
      console.error("Inventory API error:", error);
      alert("Inventory API failed. Check backend/gateway.");
    }
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();

    await createInventory({
      productId: Number(form.productId),
      productName: form.productName,
      stock: Number(form.quantity),
      lowStockThreshold: Number(form.lowStockThreshold)
    });

    setForm({
      productId: "",
      productName: "",
      quantity: "",
      lowStockThreshold: ""
    });

    loadInventory();
  };

  const handleIncrease = async (productId) => {
    const qty = prompt("Enter quantity to increase:");
    if (!qty) return;
    await increaseStock(productId, Number(qty));
    loadInventory();
  };

  const handleDecrease = async (productId) => {
    const qty = prompt("Enter quantity to decrease:");
    if (!qty) return;
    await decreaseStock(productId, Number(qty));
    loadInventory();
  };

  const handleDelete = async (id) => {
    await deleteInventory(id);
    loadInventory();
  };
  return (
    <section className="inventoryPage">
      <div className="pageTop">
        <div>
          <p className="eyebrow">Inventory Management</p>
          <h1>Stock Control</h1>
          <p>Manage product stock, low stock alerts and inventory updates.</p>
        </div>

        <button className="refreshBtn" onClick={loadInventory}>
          <RefreshCcw size={17} /> Refresh
        </button>
      </div>


      <div className="inventoryGrid">
        {inventory.map((item) => {
          const isLow =
            Number(item.stock) <= Number(item.lowStockThreshold);

          return (
            <div
              className={`inventoryCard ${isLow ? "lowStock" : ""}`}
              key={item.id}
            >
              <div className="inventoryTop">
                <div>
                  <h3>{item.productName}</h3>
                  <p>Product ID: {item.productId}</p>
                </div>

                {isLow && (
                  <span className="lowBadge">
                    <AlertTriangle size={14} /> Low
                  </span>
                )}
              </div>

              <div className="stockCircle">
                <h2>{item.stock}</h2>
                <span>in stock</span>
              </div>

              <div className="inventoryInfo">
                <p>
                  <b>Low stock limit:</b> {item.lowStockThreshold}
                </p>

                <p>
                  <b>Updated:</b>{" "}
                  {item.updatedAt
                    ?.replace("T", " ")
                    .slice(0, 16)}
                </p>
              </div>

              <div className="inventoryActions">
                <button
                  onClick={() => handleIncrease(item.productId)}
                  className="incBtn"
                >
                  <Plus size={16} /> Add
                </button>

                <button
                  onClick={() => handleDecrease(item.productId)}
                  className="decBtn"
                >
                  <Minus size={16} /> Remove
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  className="invDeleteBtn"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
    </div>

      {inventory.length === 0 && (
        <div className="emptyBox">
          <Boxes size={42} />
          <h3>No inventory found</h3>
          <p>Add stock details for products from this page.</p>
        </div>
      )}
    </section>
  );
}