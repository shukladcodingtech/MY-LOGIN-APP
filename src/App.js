import { useState } from "react";
import Login from "./Pages/login";
import Signup from "./Pages/signup";
import { BrowserRouter as Router,Routes,Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import LoginForm from "./Pages/login";
import SignupForm from "./Pages/signup";
import Sidebar from "./Component/Sidebar";
import { Navigate } from "react-router-dom";

function App() {
  
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Home/>} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/login" element={<LoginForm/>} />
      </Routes>
    </Router>
    // <div className="App">
      
    //     <p>
    //       <h1>Login Page</h1>
    //     </p>
    //     <Login />
    //     <Signup/>
    // </div>

  );
}

export default App;
