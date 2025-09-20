import { Link } from "react-router-dom";

const Header: React.FC = () => {
  return (
    <header>
      <div className="container">
        <h2>Assignment 01</h2>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;