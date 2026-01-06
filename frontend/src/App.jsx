// import React from "react";
// import { BrowserRouter as Router } from "react-router-dom";
// import AppRoutes from "./routes/routes";
// import Navbar from "./components/Navbar/Navbar";
// import "./App.css";
// import backgroundImage from "./assets/backimg3.jpg";

// function App() {
//   const style = {
//     backgroundImage: `url(${backgroundImage})`,
//   };

//   return (
//     <Router>
//       <div className="main-wrapper" style={style}>
//         <Navbar />
//         <AppRoutes />
//         <footer style={{ textAlign: "center", marginTop: "2rem", color: "#fff" }}>
//           © 2024 Resume Analyzer & AI Job Matcher
//         </footer>
//       </div>
//     </Router>
//   );
// }

// export default App;
import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/routes";
import Navbar from "./components/Navbar/Navbar";
import "./App.css";
import backgroundImage from "./assets/backimg3.jpg";

function App() {
  const style = {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  };

  return (
    <Router>
      <div className="main-wrapper" style={style}>
        {/* Navbar at top */}
        <Navbar />

        {/* Routes */}
        <div className="content-wrapper" style={{ flex: 1 }}>
          <AppRoutes />
        </div>

        {/* Footer */}
        <footer
          style={{
            textAlign: "center",
            marginTop: "auto",
            padding: "1rem",
            color: "#fff",
            backgroundColor: "rgba(0, 0, 0, 0.6)",
          }}
        >
          © 2025 Resume Analyzer & AI Job Matcher
        </footer>
      </div>
    </Router>
  );
}

export default App;
