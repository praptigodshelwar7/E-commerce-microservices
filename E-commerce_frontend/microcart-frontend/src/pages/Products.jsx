import { useEffect, useState } from "react";
import {
  deleteProduct,
  getProducts,
  searchProducts,
  getProductsByCategory,
  updateProduct
} from "../api/productApi";
import { Search, Trash2, Edit, PackageCheck } from "lucide-react";
import { getInventory } from "../api/inventoryApi";


export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [editProduct, setEditProduct] = useState(null);
  const [inventory, setInventory] = useState([]);

  const loadProducts = async () => {
    try {
      const productRes = await getProducts();
      setProducts(productRes.data);

      try {
        const inventoryRes = await getInventory();
        setInventory(inventoryRes.data || []);
      } catch (inventoryError) {
        console.error("Inventory load failed:", inventoryError);
        setInventory([]);
      }
    } catch (error) {
      console.error("Product load failed:", error);
    }
  };

  const getInventoryStock = (productId) => {
    const item = inventory.find(
      (inv) => Number(inv.productId) === Number(productId)
    );

    return item ? Number(item.stock ?? item.quantity ?? 0) : 0;
  };

  useEffect(() => {
    loadProducts();
  }, []);


  const handleSearch = async (e) => {
    const value = e.target.value;
    setSearch(value);
    setCategory("");

    if (!value.trim()) return loadProducts();

    const res = await searchProducts(value);
    setProducts(res.data);
  };

  const handleCategory = async (e) => {
    const value = e.target.value;
    setCategory(value);
    setSearch("");

    if (!value) return loadProducts();

    const res = await getProductsByCategory(value);
    setProducts(res.data);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    loadProducts();
  };


  return (
    <section className="productsPage">
      <div className="pageTop">
        <div>
          <p className="eyebrow">Product Management</p>
          <h1>Fashion Catalogue</h1>
          <p>Search, filter and manage your products.</p>
        </div>

        <div className="tools">
          <div className="searchBox">
            <Search size={18} />
            <input
              value={search}
              onChange={handleSearch}
              placeholder="Search product..."
            />
          </div>

          <select value={category} onChange={handleCategory}>
            <option value="">All Categories</option>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
            <option value="Beauty">Beauty</option>
            <option value="Mobiles">Mobiles</option>
          </select>
        </div>
      </div>

      <div className="productGrid">
        {products.map((p) => (

          <div className="productCard" key={p.id}>
            <div className="imageWrap">
              <img
                src={p.imageUrl || "https://placehold.co/300x300?text=No+Image"}
                alt={p.name}
                className="w-full h-72 object-cover rounded-t-2xl"
                onError={(e) => {
                  e.currentTarget.src = "https://placehold.co/300x300?text=No+Image";
                }}
              />

              <span className="categoryTag">{p.category}</span>
            </div>

            <div className="productInfo">
              <h3>{p.name}</h3>
              <p>{p.description}</p>

              <div className="priceRow">
                <span className="price">₹{p.price}</span>
                <span className="discount">Admin</span>
              </div>


              <div className="stock">
                <PackageCheck size={15} />
                {getInventoryStock(p.id) > 0
                  ? `${getInventoryStock(p.id)} items in stock`
                  : "Out of stock"}
              </div>

              <div className="actions">
                <button className="editBtn" onClick={() => setEditProduct(p)}>
                  <Edit size={16} /> Edit
                </button>

                <button className="deleteBtn" onClick={() => handleDelete(p.id)}>
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          </div>

        ))}
      </div>


      {editProduct && (
        <div className="modalOverlay">
          <div className="editModal">
            <h2>Edit Product</h2>
            <p>Update product details below</p>

            <input
              value={editProduct.name}
              onChange={(e) =>
                setEditProduct({ ...editProduct, name: e.target.value })
              }
              placeholder="Product Name"
            />

            <input
              value={editProduct.description}
              onChange={(e) =>
                setEditProduct({ ...editProduct, description: e.target.value })
              }
              placeholder="Description"
            />

            <input
              type="number"
              value={editProduct.price}
              onChange={(e) =>
                setEditProduct({ ...editProduct, price: Number(e.target.value) })
              }
              placeholder="Price"
            />


            <input
              name="category"
              value={editProduct.category}
              onChange={(e) =>
                setEditProduct({
                  ...editProduct,
                  category: e.target.value,
                })
              }
            />


            <input
              value={editProduct.imageUrl}
              onChange={(e) =>
                setEditProduct({ ...editProduct, imageUrl: e.target.value })
              }
              placeholder="Image URL"
            />

            <div className="modalActions">
              <button
                className="updateBtn"
                onClick={async () => {
                  const updatedProduct = {
                    name: editProduct.name,
                    description: editProduct.description,
                    price: Number(editProduct.price),

                    // send existing stock value
                    stock: editProduct.stock,

                    category: editProduct.category,
                    imageUrl: editProduct.imageUrl
                  };

                  await updateProduct(editProduct.id, updatedProduct);
                  setEditProduct(null);
                  loadProducts();
                }}
              >
                Update Product
              </button>

              <button className="cancelBtn" onClick={() => setEditProduct(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}