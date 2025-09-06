import React, { useState } from "react";  
import { useNavigate } from "react-router-dom";
import logo from "../images/logo.png"
import your_partner_image from "../images/your partner image.png"
import ai_powered_icon from "../images/ai-powered-icon.png"
import rapid_diagnostic_icon from "../images/rapid-diagnostic-icon.png"
import customizable_report_icon from "../images/customizable report icon.png"
import about_us_icon from "../images/about-us-with-shapes.png"



const Landing = () => {    
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false);
  const handleLogin = () => {
    // You can add login validation logic here before navigating
    navigate("/login"); // Navigate to the login page
  };

  const handleSignup = () => {
    navigate("/signup"); // Navigate to the sign up page
  };
  return (
    <div className="w-full">
      {/* Navbar */}
      <nav className="sticky top-0 bg-white shadow-md z-50">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center p-4">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img src={logo} alt="Logo" className="h-8" />
            <span className="text-xl font-bold text-gray-800">MediVision AI</span>
          </div>

          {/* Desktop Navigation Links */}
          <ul className="hidden md:flex space-x-6 font-medium text-gray-700">
            <li><a href="#home" className="hover:text-blue-500">Home</a></li>
            <li><a href="#about" className="hover:text-blue-500">About</a></li>
            <li><a href="#pricing" className="hover:text-blue-500">Pricing</a></li>
            <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
          </ul>

          {/* Desktop Actions */}
          <div className="hidden md:flex space-x-4">
            <button
              onClick={handleLogin}
              className="text-blue-500 hover:text-blue-600"
            >
              Login
            </button>
            <button
              onClick={handleSignup}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Join Us
            </button>
          </div>

          {/* Hamburger Menu Button */}
          <div className="md:hidden">
            <button
              className="text-gray-600 focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Dropdown Menu for Mobile */}
        {isOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <ul className="space-y-2 text-center font-medium text-gray-700 py-4">
              <li><a href="#home" className="block hover:text-blue-500">Home</a></li>
              <li><a href="#about" className="block hover:text-blue-500">About</a></li>
              <li><a href="#pricing" className="block hover:text-blue-500">Pricing</a></li>
              <li><a href="#contact" className="block hover:text-blue-500">Contact</a></li>
              <li>
                <button
                  onClick={handleLogin}
                  className="block text-center text-blue-500 hover:text-blue-600 w-full px-4"
                >
                  Login
                </button>
              </li>
              <li>
                <button
                  onClick={handleSignup}
                  className="block bg-blue-500 text-white w-11/12 mx-auto px-4 py-2 rounded hover:bg-blue-600"
                >
                  Join Us
                </button>
              </li>
            </ul>
          </div>
        )}
    </nav>
      {/* Hero Section */}
      <section id="home" className="bg-gray-50 py-16">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="max-w-lg mx-auto text-left">
            <h1 className="text-4xl font-bold leading-tight my-6">
              Your Partner in <span className="block">Smarter <span className="text-blue-500">Diagnostics</span></span>
            </h1>
            <p className="text-gray-600 mb-6 max-w-96">
              Empowering healthcare professionals with AI-driven accuracy and efficiency, revolutionizing diagnostics with advanced CT-scan analysis. Our platform delivers faster, precise, and reliable results, helping clinicians focus on what matters most patient care. With seamless scalability, robust data security, and user friendly features, we bridge the gap between cutting-edge technology and real-world medical needs, ensuring healthcare providers can make informed decisions with confidence and ease.
            </p>
            <div className="flex space-x-4">
              <button className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600">Get Quote Now</button>
              <button className="text-blue-500 border border-blue-500 px-6 py-3 rounded hover:bg-blue-50">Learn More</button>
            </div>
          </div>
          <div className="flex justify-center">
            <img src={your_partner_image} alt="Hero" className="max-w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-2 text-left px-2 py-3">
          <div className="bg-white shadow-lg rounded-lg p-6 max-w-xs mx-auto">
            <div className="w-32 h-32 mb-4">
              <img 
                src={ai_powered_icon} 
                alt="Feature 2" 
                className="mx-auto mb-4 bg-blue-500 w-24 h-24 rounded-full object-contain" 
              />
            </div>  
            <h3 className="font-bold text-lg text-gray-800 mb-2">AI-Powered Image Analysis</h3>
            <p className="text-gray-600">Leveraging advanced AI to deliver precise, accurate CT-scan interpretations.</p>
          </div>
          <div className="bg-white shadow-lg rounded-lg p-6 max-w-xs mx-auto">
            <div className="w-32 h-32">
              <img 
                src={rapid_diagnostic_icon} 
                alt="Feature 2" 
                className="mx-auto mb-4 bg-blue-500 w-24 h-24 rounded-full object-contain" 
              />
            </div>       
            <h3 className="font-bold text-lg text-gray-800 mb-2">Rapid Diagnostics</h3>
            <p className="text-gray-600">Speed up the analysis process to provide quicker results for critical cases.</p>
          </div>
          <div className="bg-white shadow-lg rounded-lg p-6 max-w-xs mx-auto">
            <div className="w-32 h-32">
              <img 
                src={customizable_report_icon} 
                alt="Feature 2" 
                className="mx-auto mb-4 bg-blue-500 w-24 h-24 rounded-full object-contain" 
              />
            </div>  
            <h3 className="font-bold text-lg text-gray-800 mb-2">Customizable Reports</h3>
            <p className="text-gray-600">Generate highly tailored, detailed reports to suit specific diagnostic needs.</p>
          </div>
        </div>
      </section>

      <div className="bg-blue-500 text-white text-center py-6">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold">
          Empowering Precision in Every CT Scan
        </h1>
      </div>

      {/* About Us */}
      <section id="about" className="bg-white py-12 px-4 sm:px-6 lg:px-16">
        <div className="max-w-screen-xl mx-auto flex flex-col lg:flex-row items-center">
          {/* Text Section */}
          <div className="lg:w-1/2">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">About Us</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Welcome to <span className="font-semibold text-gray-800">MediVision AI</span>, where we’re on a mission to change the way diagnostic imaging helps save lives. Our passion is using advanced AI technology to make CT scan analysis faster, more accurate, and easier for healthcare professionals.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We understand the challenges doctors and clinicians face when making critical decisions. That’s why we’ve created a platform that focuses on precision, efficiency, and accessibility, tools designed to help improve patient outcomes and make a real difference.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Innovation drives us, but it’s people who inspire us. We’re committed to building solutions that are not only powerful and secure but also intuitive and tailored to fit the needs of the medical community.
              Join us as we work together to transform diagnostics and create a healthier future for everyone.
            </p>
          </div>
          {/* Image Section */}
          <div className="lg:w-1/2 mt-8 lg:mt-0 lg:ml-8 flex justify-center">
            <img
              src={about_us_icon}
              alt="CT Scan Analysis"
              className="max-w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-white py-12 px-4 sm:px-6 lg:px-16">
        <div className="max-w-screen-xl mx-auto text-center">
          {/* Section Title */}
          <h2 className="text-3xl text-left font-bold text-gray-800 mb-8">Pricing</h2>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Free Trial Card */}
            <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 relative">
              {/* Blue Curved Background */}
              <div
                className="absolute top-0 left-0 w-full h-32 bg-blue-500 rounded-t-lg"
                style={{ clipPath: "ellipse(75% 50% at 50% 0%)" }}
              ></div>
              {/* Title Inside Curved Background */}
              <h3 className="text-white text-3xl font-semibold absolute top-3 left-1/2 transform -translate-x-1/2 z-10">
                Free Trial
              </h3>
              {/* Card Content */}
              <p className="text-4xl text-left font-bold text-gray-800 mt-12 mb-4">$0</p>
              <ul className="text-left space-y-2">
                <li className="flex items-center">
                  <img src="/src/images/tick.png" alt="Tick" className="w-5 h-5 mr-2" />
                  3 Reports Monthly
                </li>
                <li className="flex items-center">
                  <img src="/src/images/tick.png" alt="Tick" className="w-5 h-5 mr-2" />
                  Basic Analysis of Report
                </li>
              </ul>
              <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition mt-14">
                Sign Up
              </button>
            </div>

            {/* Monthly Plan Card */}
            <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 relative">
              {/* Blue Curved Background */}
              <div
                className="absolute top-0 left-0 w-full h-32 bg-blue-500 rounded-t-lg"
                style={{ clipPath: "ellipse(75% 50% at 50% 0%)" }}
              ></div>
              {/* Title Inside Curved Background */}
              <h3 className="text-white text-3xl font-semibold absolute top-3 left-1/2 transform -translate-x-1/2 z-10">
                Monthly
              </h3>
              {/* Card Content */}
              <p className="text-4xl text-left font-bold text-gray-800 mt-12 mb-4">
                $50<span className="text-lg font-medium">/month</span>
              </p>
              <ul className="text-left space-y-2">
                <li className="flex items-center">
                  <img src="/src/images/tick.png" alt="Tick" className="w-5 h-5 mr-2" />
                  Unlimited Report Generation
                </li>
                <li className="flex items-center">
                  <img src="/src/images/tick.png" alt="Tick" className="w-5 h-5 mr-2" />
                  Advanced Insights Available
                </li>
                <li className="flex items-center">
                  <img src="/src/images/tick.png" alt="Tick" className="w-5 h-5 mr-2" />
                  Customizable Reports
                </li>
              </ul>
              <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition mt-6">
                Sign Up
              </button>
            </div>

            {/* Yearly Plan Card */}
            <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 relative">
              {/* Blue Curved Background */}
              <div
                className="absolute top-0 left-0 w-full h-32 bg-blue-500 rounded-t-lg"
                style={{ clipPath: "ellipse(75% 50% at 50% 0%)" }}
              ></div>
              {/* Title Inside Curved Background */}
              <h3 className="text-white text-3xl font-semibold absolute top-3 left-1/2 transform -translate-x-1/2 z-10">
                Yearly
              </h3>
              {/* Card Content */}
              <p className="text-4xl text-left font-bold text-gray-800 mt-12 mb-4">
                $500<span className="text-lg font-medium">/year</span>
              </p>
              <ul className="text-left space-y-2">
                <li className="flex items-center">
                  <img src="/src/images/tick.png" alt="Tick" className="w-5 h-5 mr-2" />
                  Unlimited Report Generation
                </li>
                <li className="flex items-center">
                  <img src="/src/images/tick.png" alt="Tick" className="w-5 h-5 mr-2" />
                  Advanced Insights Available
                </li>
                <li className="flex items-center">
                  <img src="/src/images/tick.png" alt="Tick" className="w-5 h-5 mr-2" />
                  Customizable Reports
                </li>
              </ul>
              <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition mt-6">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="bg-white py-12 px-4 sm:px-6 lg:px-16">
        <div className="max-w-screen-xl mx-auto">
          {/* Section Title */}
          <h2 className="text-3xl font-bold text-gray-800 mb-8">FAQs</h2>

          {/* FAQ Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* FAQ Card 1 */}
            <div className="bg-white shadow-lg rounded-lg p-6 border border-gray-200 hover:shadow-xl transition">
              <div className="flex items-start space-x-4">
                {/* Minus Icon */}
                <img
                  src="/src/images/minus-icon-faqs.png"
                  alt="Minus Icon"
                  className="w-10 h-0.8 my-3"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    What is MediVision AI?
                  </h3>
                  <p className="text-gray-600 mt-4 w-96">
                    Our AI-driven CT-scan analysis platform revolutionizes diagnostic
                    imaging with fast, accurate, and scalable solutions for healthcare
                    professionals.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ Card 2 */}
            <div className="bg-white shadow-lg rounded-lg p-6 border border-gray-200 hover:shadow-xl transition">
              <div className="flex items-start space-x-4">
                {/* Minus Icon */}
                <img
                  src="/src/images/minus-icon-faqs.png"
                  alt="Minus Icon"
                  className="w-10 h-0.8 my-3"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    What are the premium subscription benefits?
                  </h3>
                  <p className="text-gray-600 mt-4 w-96">
                    Premium plans offer priority processing, advanced reporting and analytics tools, and personalized customer support.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ Card 3 */}
            <div className="bg-white shadow-lg rounded-lg p-6 border border-gray-200 hover:shadow-xl transition">
              <div className="flex items-start space-x-4">
                {/* Minus Icon */}
                <img
                  src="/src/images/minus-icon-faqs.png"
                  alt="Minus Icon"
                  className="w-10 h-0.8 my-3"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    Who can use this platform?
                  </h3>
                  <p className="text-gray-600 mt-4 w-96">
                    It is designed for radiologists, clinics, hospitals, and telemedicine providers, catering to diverse diagnostic needs.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ Card 4 */}
            <div className="bg-white shadow-lg rounded-lg p-6 border border-gray-200 hover:shadow-xl transition">
              <div className="flex items-start space-x-4">
                {/* Minus Icon */}
                <img
                  src="/src/images/minus-icon-faqs.png"
                  alt="Minus Icon"
                  className="w-10 h-0.8 my-3"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    How does the platform ensure data accuracy?
                  </h3>
                  <p className="text-gray-600 mt-4 w-96">
                    Advanced algorithms and machine learning techniques deliver
                    exceptional precision in every comprehensive analysis.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ Card 5 */}
            <div className="bg-white shadow-lg rounded-lg p-6 border border-gray-200 hover:shadow-xl transition">
              <div className="flex items-start space-x-4">
                {/* Minus Icon */}
                <img
                  src="/src/images/minus-icon-faqs.png"
                  alt="Minus Icon"
                  className="w-10 h-0.8 my-3"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    Is platform user-friendly for non-technical users?
                  </h3>
                  <p className="text-gray-600 mt-4 w-96">
                  Absolutely! It provides a smooth and effortless experience, designed to be user-friendly and requiring no technical expertise or prior knowledge to use effectively.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ Card 6 */}
            <div className="bg-white shadow-lg rounded-lg p-6 border border-gray-200 hover:shadow-xl transition">
              <div className="flex items-start space-x-4">
                {/* Minus Icon */}
                <img
                  src="/src/images/minus-icon-faqs.png"
                  alt="Minus Icon"
                  className="w-10 h-0.8 my-3"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">
                    What sets this platform apart?
                  </h3>
                  <p className="text-gray-600 mt-4 w-96">
                    Precision, ease of use, and cutting-edge AI technology combine in a solution tailored to enhance medical imaging accuracy and efficiency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    
    <footer id="footer" className="bg-blue-100 py-8 px-4 sm:px-6 lg:px-16">
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold text-black mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#about" className="text-gray-900 font-semibold hover:text-gray-950">
                About Us
              </a>
            </li>
            <li>
              <a href="#pricing" className="text-gray-900 font-semibold hover:text-gray-800">
                Pricing
              </a>
            </li>
            <li>
              <a href="#faqs" className="text-gray-900 font-semibold hover:text-gray-800">
                FAQs
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div id="contact">
          <h3 className="text-lg font-bold text-black mb-4">Contact Us</h3>
          <ul className="space-y-4">
            {/* Phone */}
            <li className="flex items-center space-x-3">
              <img
                src="/src/images/contact-icon.png"
                alt="Contact Icon"
                className="w-5 h-5"
              />
              <span className="text-gray-900 font-semibold">+92 3313 299229</span>
            </li>
            {/* Location */}
            <li className="flex items-center space-x-3">
              <img
                src="/src/images/location-icon.png"
                alt="Location Icon"
                className="w-5 h-5"
              />
              <span className="text-gray-900 font-semibold">University Road, Karachi</span>
            </li>
            {/* Email */}
            <li className="flex items-center space-x-3">
              <img
                src="/src/images/email-icon.png"
                alt="Email Icon"
                className="w-5 h-5"
              />
              <span className="text-gray-900 font-semibold">medivisionai@help.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-bold text-black mb-4">
            Subscribe To Our Newsletter
          </h3>
          <form className="flex space-x-0">
            <input
              type="email"
              placeholder="Your Email"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring focus:ring-blue-200"
            />
            <button
              type="submit"
              className="bg-gray-900 text-white px-6 py-2 rounded-r-md hover:bg-blue-900 transition shadow-md shadow-white"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12 text-center font-semibold text-gray-900 text-sm">
        Copyrights © 2024 MediVision AI. All Rights Reserved
      </div>
    </footer>

    </div>
  );
};

export default Landing;






