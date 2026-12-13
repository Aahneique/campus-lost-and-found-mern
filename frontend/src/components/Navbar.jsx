import { Link, NavLink } from "react-router";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">Campus Lost &amp; Found</Link>
      <div className="nav-links">
        <NavLink to="/" end>Browse Items</NavLink>
        <NavLink to="/post">Post Item</NavLink>
      </div>
    </nav>
  );
}
