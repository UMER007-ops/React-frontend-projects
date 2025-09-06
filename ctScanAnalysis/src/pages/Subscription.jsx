import React, { useState } from "react";
import Sidebar from "../components/sidebar";


const Card = ({ title, children }) => (
    <div className="border rounded-xl bg-white shadow-md text-center relative overflow-hidden">
      {/* Blue Curved Background */}
      <div
        className="absolute top-0 left-0 w-full h-32 bg-blue-500"
        style={{ clipPath: "ellipse(75% 50% at 50% 0%)" }}
      ></div>
      <div className="relative text-white py-4 font-bold rounded-t-xl">
        {title}
      </div>
      <div className="p-6 relative">{children}</div> 
    </div>
  );

const Subscription = () => {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-dashboardBG"> 
      {/* Sidebar */}
      <div className="sticky top-0 lg:h-screen lg:w-64 w-full bg-white shadow-md z-10">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6 bg-blue-50">
        {/* Header */}
        <h1 className="text-2xl font-bold text-left mb-4">
          Choose Your Perfect Subscription Plan
        </h1>
        <p className="text-left text-gray-600 mb-8 leading-relaxed">
            Explore tailored subscription options designed to meet your unique needs. Choose a plan that works
            <span className="inline sm:block">
                best for you and unlock premium features today!
            </span>
         </p>

        {/* Subscription Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Free Trial Card */}
          <Card title="Free Trial">
            <p className="text-4xl font-bold mb-4 text-left">$0</p>
            <ul className="mb-6 space-y-2 text-gray-600">
              <li className="flex items-center"><img src="/src/images/tick.png" alt="Tick" className="w-5 h-5 mr-2" /> 3 Reports Monthly</li>
              <li className="flex items-center"><img src="/src/images/tick.png" alt="Tick" className="w-5 h-5 mr-2" /> Basic Analysis Of Report</li>
            </ul>
            <button className="bg-blue-500 text-white py-2 px-4 mt-[60px] rounded-lg w-full">
              Subscribe
            </button>
          </Card>

          {/* Monthly Plan Card */}
          <Card title="Monthly">
            <p className="text-4xl text-left font-bold mb-2">$500<span className="text-lg font-medium">/month</span></p>
            <ul className="mb-6 space-y-2 text-gray-600">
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
            <button className="bg-blue-500 text-white py-2 px-4 mt-[36px] rounded-lg w-full">
              Subscribe
            </button>
          </Card>

          {/* Yearly Plan Card */}
          <Card title="Yearly">
            <p className="text-4xl font-bold mb-2">$5000<span className="text-lg font-medium">/year</span></p>
            <ul className="mb-6 space-y-2 text-gray-600">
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
            <button className="bg-blue-500 text-white py-2 px-4 mt-[36px] rounded-lg w-full">
              Subscribe
            </button>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Subscription;