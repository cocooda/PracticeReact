import { Link } from "react-router-dom";

function ProductItem({ product }) {
  return (
    <div
      style={{
        border: "1px solid black",
        margin: "10px",
        padding: "10px"
      }}
    >
      <h3>{product.title}</h3>

      <p>Price: ${product.price}</p>

      <Link to={`/products/${product.id}`}>
        View Detail
      </Link>

    </div>
  );
}

export default ProductItem;