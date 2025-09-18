import { useState } from "react";
import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Register from "./RegisterForm";
import Registration from "./reacthookform";

function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const handleSubmit = (e) => {
    alert("\nname:" + name + "\nEmail :" + email + "\nPassword:" + password);
    navigate("/");
  };
  return (
    <div className="signup-container">
      <h2>Signup Form</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <lable>Name:</lable>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeHolder="Name"
            required
          />
        </div>

        <div>
          <label>Email: </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeHolder="Email"
            required
          />
        </div>

        <div>
          <label>Password: </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeHolder="Password"
            required
          />
        </div>

        <button type="submit">Signup</button>
      </form>
      <button type="submit">
        <Link to="/Login">go to login page</Link>
      </button>
      <Register />

      <Registration />
    </div>
  );
}

export default SignupForm;
