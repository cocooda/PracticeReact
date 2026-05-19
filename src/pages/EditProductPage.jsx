import { useEffect, useState } from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

function EditProductPage() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {

    const response = await fetch(
      `https://dummyjson.com/products/${id}`
    );

    const data = await response.json();

    setTitle(data.title);
    setPrice(data.price);
  };

  const handleUpdate = async () => {

    await fetch(
      `https://dummyjson.com/products/${id}`,
      {
        method: "PUT",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          title,
          price
        })
      }
    );

    alert("Updated!");

    navigate(`/products/${id}`);
  };

  return (
    <div>

      <h1>Edit Product</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />

      <input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <br />

      <button onClick={handleUpdate}>
        Save
      </button>

    </div>
  );
}

export default EditProductPage;