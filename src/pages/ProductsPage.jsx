import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";

function ProductsPage() {

  const [products, setProducts] = useState([]);

  const [page, setPage] = useState(1);

  const limit = 10;

  const skip = (page - 1) * limit;
  
  useEffect(() => {
    fetchProducts();
  }, [page]);

  const fetchProducts = async () => {

    const response = await fetch(
      `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
    );

    const data = await response.json();

    setProducts(data.products);
  };

  return (
    <div>

      <Navbar />

      <h1>Products</h1>

      <ProductList products={products} />
      <Link to="/products/add">
        <button>Add Product</button>
      </Link>

      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>

      <span> Page {page} </span>

      <button
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>

    </div>
  );
}

export default ProductsPage;