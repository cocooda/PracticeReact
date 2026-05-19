import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

function AddProductPage() {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  const handleAddProduct = async () => {

    const response = await fetch(
      "https://dummyjson.com/products/add",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          title,
          price
        })
      }
    );

    const data = await response.json();

    console.log(data);

    alert("Product added!");

    navigate("/products");
  };

  return (
    <div>

      <Navbar />

      <h1>Add Product</h1>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <br />

      <button onClick={handleAddProduct}>
        Add Product
      </button>

    </div>
  );
}

export default AddProductPage;