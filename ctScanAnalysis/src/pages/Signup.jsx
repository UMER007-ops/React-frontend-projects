import React, { useState } from "react";
import signupBg from "../images/signup_bg.jpg";
import eyeIcon from "../images/eye_icon.png";
import { useNavigate } from "react-router-dom";
import logo from "../images/logo.png";

const SignUp = () => {
  const navigate = useNavigate(); 

  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleLogin = () => {
    navigate("/login"); // Navigate to the Login page
  };

  return (
    <div className="flex min-h-screen flex-col lg:flex-row overflow-hidden">
      {/* Left Section */}
      <div className="w-full lg:w-2/5 bg-white flex flex-col justify-center p-8 sm:p-12">
        <div className="-mt-12">
          {/* Logo */}
          <img src={logo} alt="Logo" className="w-16 h-16 mb-4 -mx-3" />
          <h1 className="text-2xl sm:text-3xl font-bold text-center lg:text-left">
            Get started with ScanSmart
          </h1>
          <p className="text-gray-600 text-center lg:text-left">
            Transforming Imaging, Empowering Care
          </p>
        </div>

        {/* Form */}
        <form className="mt-6"> 
          <div className="mb-6">
            <label className="block text-gray-700 font-medium">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="mb-6 relative">
            <label className="block text-gray-700 font-medium">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type={passwordVisible ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:border-blue-500"
            />
            <img
              src={eyeIcon}
              alt="Toggle Password Visibility"
              className="absolute top-1/2 right-3 transform -translate-y-1/4 cursor-pointer w-8 h-8"
              onClick={() => setPasswordVisible(!passwordVisible)}
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 font-medium">Company Name</label>
            <input
              type="text"
              placeholder="Enter your company name"
              className="w-full border border-gray-300 p-2 rounded-md focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="mb-6 flex items-center">
            <input
              type="checkbox"
              id="terms"
              className="mr-2 w-4 h-4 text-green-500 focus:ring-0"
            />
            <label htmlFor="terms" className="text-gray-600 text-sm">
              I agree to the{" "}
              <a href="#" className="text-blue-500 underline">
                terms of use
              </a>{" "}
              and{" "}
              <a href="#" className="text-blue-500 underline">
                privacy statement
              </a>
            </label>
          </div>

          <button className="w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600">
            Sign Up
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <button onClick={handleLogin} className="text-blue-500 underline">
            Log in
          </button>
        </p>
      </div>

      {/* Right Section */}
      <div
        className="relative w-full lg:w-3/5 bg-cover bg-center text-white flex items-center justify-center p-4"
        style={{ backgroundImage: `url(${signupBg})` }}
      >
        <p className="lg:text-4xl text-lg font-medium text-green-500 mt-[19rem] sm:mt-[20rem] lg:mt-[21rem] xl:mt-[22rem] w-4/5 mx-auto blur-text text-center sm:text-left">
          In the realm of diagnostics, speed and accuracy save lives—let us be
          your ally in that mission.
        </p>
      </div>
    </div>
  );
};

export default SignUp;

