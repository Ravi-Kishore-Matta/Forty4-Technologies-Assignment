import { Link } from "react-router-dom";
export default function Navbar(){
  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link to="/">User Management</Link>
        <Link to="/create" className="btn">+ Add User</Link>
      </div>
    </nav>
  );
}
