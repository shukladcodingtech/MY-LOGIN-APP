/* eslint-disable no-useless-concat */
import { useState } from "react";
import React from "react";
import { Link } from "react-router-dom";
import Test from "./form";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const handleSubmit = (e) => {
    alert("username:" + " " + username + " " + "password" + " " + password); // it this way also
  };
  return (
    // <div className='login-container'>

    //     <div className='form-group'>

    //       />
    //     </div>
    //   </button>
    // </div>
    <div className="flex items-center justify-center min-h-screen bg-pink-100">
      <div className="bg-black shadow-lg rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6 text-white">
          Login form
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Email Input */}
          <div className="mb-4">
            <label className="block text-white mb-2">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              onChange={(e) => setUsername(e.target.value)} // store username
              placeHolder="Email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
          </div>

          {/* Password Input */}
          <div className="mb-4">
            <label className="block text-white mb-2">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)} // store password
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-pink-700 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            login
          </button>
        </form>
        <p className="text-sm text-yellow-600 mt-4 text-center">
          Don’t have an account?{" "}
          <Link className="text-green-500 hover:underline" to="/signup">
            Go to Sign up page
          </Link>
        </p>
      </div>
      <Test />
    </div>
  );
}

export default LoginForm;
