// import React, { useState } from "react";
// import "./Login.css";

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     console.log("Email:", email);
//     console.log("Password:", password);

//     // You can add your login logic here (API call etc.)
//   };

//   return (
//     <div className="login-container">
//       <form className="login-box" onSubmit={handleSubmit}>
//         <h2>Login</h2>

//         <div className="input-group">
//           <label>Email</label>
//           <input 
//             type="email" 
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter your email"
//             required 
//           />
//         </div>

//         <div className="input-group">
//           <label>Password</label>
//           <input 
//             type="password" 
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter your password"
//             required 
//           />
//         </div>

//         <button type="submit" className="btn-login">Login</button>

//         <p className="signup-text">
//           Don’t have an account? <a href="/Register">Sign Up</a>
//         </p>
//       </form>
//     </div>
//   );
// }

// export default Login;


import React, { useState } from "react";
import "./Login.css";

function Login({ closeLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        
        {/* Close Button */}
        <span className="close-btn" onClick={closeLogin}>✖</span>

        <h2>Login</h2>

        <div className="input-group">
          <label>Email</label>
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required 
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required 
          />
        </div>

        <button type="submit" className="btn-login">Login</button>

        <p className="signup-text">
          Don’t have an account? <a href="/Register">Sign Up</a>
        </p>
      </form>
    </div>
  );
}

export default Login;
