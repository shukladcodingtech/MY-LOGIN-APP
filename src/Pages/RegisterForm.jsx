import { useState } from "react";
import { BsSortNumericUp } from "react-icons/bs";
import { Link } from "react-router-dom";

function Register() {
  const [fullname, setFullname] = useState("");
  const [fullnameErr, setFullnameerr] = useState("");
  const [address, setAddress] = useState("");
  const [addressErr, setAddressErr] = useState("");
  const [state, setState] = useState("");
  const [stateErr, setStateErr] = useState("");
  const [pincode, setPincode] = useState("");
  const [pincodeErr, setPincodeErr] = useState("");
  const [email, setEmail] = useState("");
  const [emailErr, setEmailErr] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneErr, setPhoneErr] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");
  const [passwordErr, setPasswordErr] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    const mobileRegex = /^(?:\+91|0)?[6-9]\d{9}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const pincodeRegex = /^[1-9][0-9]{5}$/;

    e.preventDefault();
    if (!fullname) {
      setFullnameerr("please enter name.");
      return;
    }
    if (!address) {
      setAddressErr("please enter address");
      return;
    }
    if (!state) {
      setStateErr("Please enter your state");
      return;
    }
    if (!pincodeRegex.test(pincode)) {
      setPincodeErr("Please enter a valid 6-digit pincode");
      return;
    } else {
      setPincodeErr("");
    }
    if (!emailRegex.test(email)) {
      setEmailErr("Please enter a valid email address");
      return;
    }
    if (!mobileRegex.test(phone)) {
      setPhoneErr("Please enter a valid 10-digit phone number");
      return;
    }

    if (!password) {
      setPasswordErr(
        "Password must be at least 8 characters, include uppercase, lowercase and number"
      );
      return;
    }
    if (!confirmPassword) {
      setPasswordErr("please enter confirm password");
      return;
    }
    if (confirmPassword !== password) {
      setPasswordErr("Passwords do not match!");
      return;
    }
    setFullnameerr("");
    setAddressErr("");
    setStateErr("");
    setEmailErr("");
    setPhoneErr("");
    setPasswordErr("");
    setConfirmPassword("");

    alert(
      "\nFull name:" +
        " " +
        fullname +
        " " +
        "\nAddress:" +
        " " +
        address +
        " " +
        "\nState:" +
        " " +
        state +
        " " +
        "\nPincode:" +
        " " +
        pincode +
        " " +
        "\nPassword:" +
        " " +
        password +
        " " +
        "\nConfirm Password:" +
        " " +
        confirmPassword +
        " " +
        "\nEmail:" +
        " " +
        email +
        " " +
        "\nPhone:" +
        " " +
        phone +
        " " +
        "\nGender:" +
        " " +
        gender +
        " "
    );
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="bg-blue-300 shadow-lg rounded-2xl p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Register Form</h2>

        <form onSubmit={handleSubmit}>
          <form onSubmit={handleSubmit}></form>

          {/* Full Name */}
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Full Name</label>
            <input
              name="fullname"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
              placeholder="Enter your full name"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                fullnameErr ? "border-red-500" : ""
              }`}
            />
            {fullnameErr && ( //agar fullname field blank nahi hai to error msz show karo varna kuchh mat show karo.
              <p className="text-red-500 text-sm mt-1">{fullnameErr}</p>
            )}
          </div>

          {/* Address */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Address</label>
            <input
              name="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Fill your address"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {addressErr && (
              <p className="text-red-500 text-sm mt-1">{addressErr}</p>
            )}
          </div>

          {/* State */}
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">State</label>
            <input
              value={state}
              onChange={(e) => setState(e.target.value)}
              placeholder="Enter your state"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                stateErr ? "border-red-500 bg-red-100" : "border-gray-300"
              }`}
            />
            {stateErr && (
              <p className="text-red-500 text-sm mt-1">{stateErr}</p>
            )}
          </div>
          {/* Pincode */}
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Pincode</label>
            <input
              type="number"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              placeholder="Enter your pincode"
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                pincodeErr ? "border-red-500 bg-red-100" : "border-gray-300"
              }`}
            />
            {pincodeErr && (
              <p className="text-red-500 text-sm mt-1">{pincodeErr}</p>
            )}
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg bg-gray-300-200 focus:outline-none focus:ring-2 focus:ring-blue-50"
            />
            {emailErr && (
              <p className="text-red-500 text-sm mt-1">{emailErr}</p>
            )}
          </div>

          {/* Phone Number */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Phone Number</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {phoneErr && (
              <p className="text-red-500 text-sm mt-1">{phoneErr}</p>
            )}
          </div>
          {/* gender */}
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Gender</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              placeholder="Enter gender"
              className="w-full px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Confirm Password */}
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {passwordErr && (
              <p className="text-red-500 text-sm mt-1">{passwordErr}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-pink-700 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-black mt-4 text-center">
          Already have an account?{" "}
          <Link className="text-green-900 hover:underline" to="/Login">
            Go to login page
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
