import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import axios from "axios";

export default function AddProduct() {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "",
    imageUrl: ""
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:8080/api/products",
        {
          name: product.name,
          description: product.description,
          price: Number(product.price),
          stock: Number(product.stock),
          category: product.category,
          imageUrl: product.imageUrl
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log("Product created:", response.data);

      navigate("/products", { replace: true });

    } catch (error) {
      console.error("Add Product Error:", error);

      if (error.response) {
        alert(error.response.data?.message || "Failed to add product");
      } else {
        alert(error.message);
      }
    }
  };

  return (
    <section className="formPage">
      <form className="productForm" onSubmit={handleSubmit}>
        <h1>Add New Product</h1>
        <p>Create a new product for your fashion catalogue.</p>

        <input
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          required
        />

        <input
          name="description"
          placeholder="Description"
          value={product.description}
          onChange={handleChange}
          required
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          required
        />
        <input
          name="stock"
          type="number"
          placeholder="Stock Quantity"
          value={product.stock}
          onChange={handleChange}
          required
        />


        <select
          name="category"
          value={product.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Kids">Kids</option>
          <option value="Footwear">Footwear</option>
          <option value="Accessories">Accessories</option>
        </select>

        <input
          name="imageUrl"
          placeholder="Image URL"
          value={product.imageUrl}
          onChange={handleChange}
          required
        />

        <button type="submit" className="primaryBtn">
          <PlusCircle size={20} /> Add Product
        </button>
      </form>
    </section>
  );
}