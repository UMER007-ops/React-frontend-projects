import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate from React Router
import loginBg from "../images/login_bg.jpg";
import eyeIcon from "../images/eye_icon.png";
import logo from "../images/logo.png";

const Login = () => {
  const navigate = useNavigate(); // Hook for navigation

  // Function to handle login action
  const handleLogin = () => {
    // You can add login validation logic here before navigating
    navigate("/dashboard"); // Navigate to the Dashboard page
  };

  const handleSignup = () => {
    navigate("/signup"); // Navigate to the sign-up page
  };

  // Form state for email and password
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);

  // Handle form submission (Simulating login)
  const handleSubmit = (e) => {
    e.preventDefault();

    // Here, you can add your authentication logic (e.g., check email and password)
    // For now, we simulate successful login and redirect to dashboard
    if (email && password) {
      // Redirect to the Dashboard page
      navigate("/dashboard", { replace: true });
    } else {
      alert("Please fill in both email and password");
    }
  };

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Left Section */}
      <div className="w-full lg:w-2/5 bg-white flex flex-col justify-center p-8 sm:p-12">
        <div className="mb-8">
          {/* Logo */}
          <img src={logo} alt="Logo" className="w-16 h-16 mb-4 -mx-3" />
          <h1 className="text-2xl sm:text-3xl font-bold text-center lg:text-left">Welcome Back</h1>
          <p className="text-gray-600 text-center lg:text-left">
            Transforming Imaging, Empowering Care
          </p>
        </div> 
        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-gray-700 font-medium">Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="mb-6 relative">
            <label className="block text-gray-700 font-medium">Password</label>
            <input
              type={passwordVisible ? "text" : "password"}
              id="password"
              placeholder="Enter your password"
              className="w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:border-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <img
              src={eyeIcon}
              alt="Toggle Password Visibility"
              className="absolute top-1/2 right-3 transform -translate-y-1/4 cursor-pointer w-8 h-8"
              onClick={() => setPasswordVisible(!passwordVisible)}
            />
          </div>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="rememberMe"
                className="mr-2 w-4 h-4 text-green-500 focus:ring-0"
              />
              <label htmlFor="rememberMe" className="text-gray-600 text-sm">
                Remember Me
              </label>
            </div>
            <a href="#" className="text-blue-500 text-sm underline">
              Forgot password?
            </a>
          </div>
          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600"
          >
            Login
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          Haven’t joined yet?{" "}
          <button
            onClick={handleSignup}
            className="text-blue-500 underline"
          >
            Sign up
          </button>
        </p>
      </div>

      {/* Right Section */}
      <div
        className="relative w-full lg:w-3/5 bg-cover bg-center text-white flex items-center justify-center p-10"
        style={{ backgroundImage: `url(${loginBg})` }}
      >
        <p className="lg:text-4xl text-lg font-medium text-green-500 mt-[19rem] sm:mt-[20rem] lg:mt-[21rem] xl:mt-[22rem] w-4/5 mx-auto blur-text text-center sm:text-left">
          Precision in diagnostics is not just a goal; it’s a commitment to
          saving lives—join us in making a difference.
        </p>
      </div>
    </div>
  );
};

export default Login;
