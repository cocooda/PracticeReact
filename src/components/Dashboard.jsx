import { Link } from "react-router-dom";

function Dashboard({ username }) {
  return (
    <div>
      <h1>Chào {username}</h1>

      <h2>Menu</h2>

      <ul>
        <li>
          <Link to="/products">
            Products
          </Link>
        </li>

        <li>
          <Link to="/categories">
            Categories
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Dashboard;