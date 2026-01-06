// import React from "react";
// import { Link } from "react-router-dom"; // Import Link
// import "./Navbar.css";
// import logoImage from "../../assets/Res_logo.png";

// const Navbar = () => {
//   return (
//     <nav className="navbar">
//       <div className="logo">
//         <img src={logoImage} alt="Logo" className="logo-img" />
//         <span>Resume Analyzer & AI Job Matcher</span>
//       </div>

//       <ul className="nav-links">
//         <li>
//           <Link to="/">Home</Link>
//         </li>
//         <li>
//           <Link to="/matches">Matches</Link>
//         </li>
//         <li>
//           <Link to="/dashboard">Dashboard</Link>
//         </li>
//         <li>
//           <Link to="/signin">
//             <button className="btn sign-in">Sign In</button>
//           </Link>
//         </li>
//         <li>
//           <Link to="/signup">
//             <button className="btn sign-up">Sign Up</button>
//           </Link>
//         </li>
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Navbar.css";
import logoImage from "../../assets/Res_logo.png";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logoImage} alt="Logo" className="logo-img" />
        <span>Resume Analyzer & AI Job Matcher</span>
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/matches">Matches</Link>
        </li>
        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>

        {!user ? (
          <>
            <li>
              <Link to="/signin">
                <button className="btn sign-in">Sign In</button>
              </Link>
            </li>
            <li>
              <Link to="/signup">
                <button className="btn sign-up">Sign Up</button>
              </Link>
            </li>
          </>
        ) : (
          <li>
            <button onClick={handleLogout} className="btn logout-btn">
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
