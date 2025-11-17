// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Home.css";
// function UserDashboard() {
//   const [username, setUsername] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     const user = localStorage.getItem("loggedInUser");
//     if (!user) navigate("/login");
//     setUsername(user);
//   }, [navigate]);

//   const logout = () => {
//     localStorage.removeItem("loggedInUser");
//     navigate("/login");
//   };

//   return (
//     <div style={{ padding: "40px", textAlign: "center" }}>
//       <h1>Welcome, {username}! 🎉</h1>
//       <button
//         onClick={logout}
//         style={{
//           marginTop: "20px",
//           padding: "10px 20px",
//           background: "#122858",
//           color: "white",
//           border: "none",
//           borderRadius: "6px",
//           cursor: "pointer"
//         }}
//       >
//         Logout
//       </button>
//     </div>
//   );
// }

// export default UserDashboard;
