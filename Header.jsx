import { Link, useNavigate } from "react-router-dom";

function Header() {
const name=localStorage.getItem("username");
const navigate=useNavigate();

  return (
    <header className="header">
      <h1 className="logo">KL University Shop</h1>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/Products1">Products1</Link>
        <Link to="/cart">Cart</Link>
         <button onClick={() => {
              localStorage.removeItem("isLoggedIn");
              localStorage.removeItem("username");
              window.location.reload();
            }} className="btn">Log Out</button>
      </nav>

  
    </header>
  );
}

export default Header;