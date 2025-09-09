import { Link } from "react-router-dom";
import Search from "./Search";

function Header (cartItems) {
    return (
    <nav className="navbar row">
    <div className="col-12 col-md-3">
        <div className="navbar-brand">
          <Link to="/"><img width="150px" src="/images/logo.png" alt="Logo" /></Link>
        </div>
    </div>

     <div className="col-12 col-md-6 d-flex justify-content-center align-items-center">
     <Search />
  </div>

     


   <div className="col-12 col-md-3 mt-4 mt-md-0 text-center">
        <span id="cart" className="ml-3">Shopping Begins!</span>
        
    </div>
    </nav>
    );
}


export default Header;

