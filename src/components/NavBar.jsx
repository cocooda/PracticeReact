import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/dashboard">
        Dashboard
      </Link>

      {" | "}

      <Link to="/products">
        Products
      </Link>

      {" | "}

      <Link to="/categories">
        Categories
      </Link>
    </nav>
  );
}

export default Navbar;