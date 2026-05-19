import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

function ProductDetailPage() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {

    const response = await fetch(
      `https://dummyjson.com/products/${id}`
    );

    const data = await response.json();

    setProduct(data);
  };

  if (!product) {
    return <p>Loading...</p>;
  }

  const handleDelete = async () => {

    try {

      const response = await fetch(
        `https://dummyjson.com/products/${id}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (response.ok) {

        alert("Delete successful!");

        console.log(data);

        navigate("/products");

      } else {

        alert("Delete failed!");

      }

    } catch (error) {

      console.error(error);

      alert("Something went wrong!");

    }
  };

  return (
    <div>

      <Navbar />

      <h1>{product.title}</h1>

      <p>Price: ${product.price}</p>

      <p>{product.description}</p>
    
        <button onClick={handleDelete}>
        Delete
        </button>

        <button
          onClick={() => navigate(`/products/edit/${id}`)}
        >
          Edit
        </button>
    </div>

    
  );
}

export default ProductDetailPage;