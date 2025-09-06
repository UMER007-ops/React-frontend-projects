import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import logo from "../images/logo.png";
import backIcon from "../images/back icon.png";
import notificationIcon from "../images/notification icon.png";
import settingIcon from "../images/setting icon.png";
import largeAvatar from "../images/large human avatar.png";
import smallAvatar from "../images/small human avatar.png";
import addReminderIcon from "../images/plus- addd reminder icon.png";
import downloadIcon from "../images/download icon.png";
import exclamationIcon from "../images/exclamation- danger icon.png";
import uploadIcon from "../images/image icon.png";
import HemorrhageFound from "../images/hemorhhage found on image.png";
import previewIcon from "../images/preview now icon.png";
import uploadImage1 from "../images/image 1 of upload image.png";
import uploadImage2 from "../images/image 2 of upload image.png";
import SegmentedProgressBar from "../components/SegmentedProgressBar";
import Calendar from "../components/Calendar";

const ReportsPage = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(50); // State for progress bar
  const [uploadedImages, setUploadedImages] = useState([
    uploadImage1,
    uploadImage2,
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAllImages, setShowAllImages] = useState(false);

  const images = [
    { id: 1, progress: 81.2 },
    { id: 2, progress: 72.2 },
    { id: 3, progress: 64.2 },
    { id: 4, progress: 59.0 },
    { id: 5, progress: 45.3 },
  ];

  const visibleImages = showAllImages ? images : images.slice(0, 3);

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => URL.createObjectURL(file));
    setUploadedImages([...uploadedImages, ...newImages]);
  };
  const handleBackButton = () => {
    navigate('/dashboard')
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-blue-50">
  {/* Main Content */}
  <div className="flex-1 flex flex-col p-6">
    <div className="min-h-screen w-full bg-blue-50 p-4">
      {/* Header */} 
      <header className="flex items-center justify-between mb-6 w-full">
        <div className="flex items-center gap-4 flex-col w-full sm:flex-row">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <img src={logo} alt="Logo" className="w-10 h-10" />
            <h1 className="text-lg font-bold">MediVision AI</h1>
          </div>
          
          {/* Search Input */}
          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder="Search"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="absolute top-3 right-10 text-gray-500">
              <i className="fas fa-microphone"></i>
            </button>
            <button className="absolute top-3 right-3 text-gray-500">
              <i className="fas fa-search"></i>
            </button>
          </div>
        </div>

        {/* Icons for Small Screens */}
        <div className="flex items-center gap-4 mt-4 md:mx-4 md:-my-[32px] sm:mx-4 sm:-my-[32px] lg:hidden">
          <button className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <img
              src="/src/images/notification icon.png"
              alt="Notification"
              className="w-5 h-5"
            />
          </button>
          <button className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <img
              src="/src/images/setting icon.png"
              alt="Settings"
              className="w-5 h-5"
            />
          </button>
          <img
            src="/src/images/small human avatar.png"
            alt="User Avatar"
            className="w-10 h-10 rounded-full"
          />
        </div>
      </header>

      {/* Back Button and Title */}
      <div className="flex items-center gap-4 mb-6">
        <button className="p-2" onClick={handleBackButton}>
          <img src={backIcon} alt="Back" className="w-6 h-6" />
        </button>
        <h2 className="text-xl font-bold">Report</h2>
      </div>
      {/* Large Avatar Section for Small Screens */}
    <div className="bg-blue-100 p-4 rounded-lg mb-6 text-center lg:hidden">
      <img
        src="/src/images/large human avatar.png"
        alt="Large Avatar"
        className="w-16 h-16 rounded-full mx-auto mb-4"
      />
      <h3 className="font-bold text-lg">Ashir Afzal</h3> 
      <p className="text-sm text-gray-700">25 years old | Karachi</p>
      <p className="text-sm text-gray-700">abc clinic address hehe</p>
    </div>

      {/* Upload Section */}
      <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-6 flex flex-col items-center justify-center mb-6">
        <img src={uploadIcon} alt="Upload" className="w-12 h-12 mb-4" />
        <p>
          <a href="#" className="text-blue-500 underline">
            <button
              onClick={toggleModal}
              className="text-blue-500 underline"
            >
              Fill patient details
            </button>
          </a>{" "}
          and upload images
        </p>
        <p className="text-gray-500">JPG, JPEG, PNG less than 1MB</p>
        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-full max-w-md p-6 relative">
              {/* Close Button (Top-Left) */}
              <button
                onClick={toggleModal}
                className="absolute top-3 left-3 text-gray-500 text-2xl font-bold hover:text-gray-700 focus:outline-none "
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  className="w-6 h-6 text-gray-600 hover:text-black"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              {/* Modal Content */}
              <h2 className="text-xl font-bold mb-4 mt-4 px-4">Generate New Report</h2>
              <form className="px-4">
                {/* Name and Age */}
                <div className="flex gap-4 mb-4">
                  <div className="flex-1">
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full p-2 border rounded-lg focus:ring focus:ring-blue-300"
                      placeholder="Enter patient name"
                    />
                  </div>
                  <div className="flex-1">
                    <label htmlFor="age" className="block text-sm font-medium mb-2">
                      Age
                    </label>
                    <input
                      type="number"
                      id="age"
                      className="w-full p-2 border rounded-lg focus:ring focus:ring-blue-300"
                      placeholder="Enter age"
                    />
                  </div>
                </div>

                {/* Details */}
                <div className="mb-4">
                  <label htmlFor="details" className="block text-sm font-medium mb-2">
                    Details (Optional)
                  </label>
                  <textarea
                    id="details"
                    rows="3"
                    className="w-full p-2 border rounded-lg focus:ring focus:ring-blue-300"
                    placeholder="Enter details about the patient"
                  ></textarea>
                </div>

                {/* Upload Images */}
                <div className="flex flex-col items-center gap-2">
                  <img src={uploadIcon} alt="Upload" className="w-12 h-12" />
                  <p className="text-gray-500 text-sm">Upload Images</p>
                  <p className="text-gray-400 text-xs">JPG, JPEG, PNG less than 1MB</p>
                  <input
                    type="file"
                    className="block w-full mt-2"
                    accept=".jpg,.jpeg,.png"
                    multiple
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="mt-6 w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600"
                >
                  Generate Report
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* Uploaded Images */}
      <div className="flex items-center gap-4 w-full">
        {uploadedImages.map((image, index) => (
          <div key={index} className="relative w-24 h-24">
            <img
              src={image}
              alt={`Uploaded ${index}`}
              className="w-full h-full object-cover rounded-lg"
            />
            {index === 1 && (
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white font-bold rounded-lg">
              </div>
            )}
          </div>
        ))}
        <button className="w-24 h-24 bg-gray-100 flex items-center justify-center rounded-lg border border-gray-300">
          <i className="fas fa-plus text-2xl text-gray-500"></i>
        </button>
      </div>

      {/* Hemorrhage Detection */}
      <div className="mt-8">
        <div className="bg-red-500 text-white p-8 rounded-md flex items-center justify-center">
          <span className="ml-2 font-bold text-lg">Intraparenchymal Hemorrhage Detected</span>
          <img src={exclamationIcon} alt="Danger" className="h-6 ml-2" />
        </div>
      </div>

      {/* Predictor Section */}
      <div className="w-full mt-6 bg-blue-50 py-4 rounded-lg">
        <h3 className="text-xl font-semibold mb-4">Hemorrhage Predictor</h3>
        <div className="relative w-64 h-32 mx-auto">
            <SegmentedProgressBar progress={progress} />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold text-black">{progress}%</span>
          </div>
        </div>
      </div>

      {/* Hemorrhage Found on Images */}
      <div className="-mt-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Hemorrhage Found On Images</h2>

        <div className="space-y-4">
          {visibleImages.map((image) => (
            <div key={image.id} className="flex items-center space-x-4">
              <img
                src={HemorrhageFound}
                alt="Hemorrhage Found"
                className="w-20 h-20 rounded-md object-cover"
              />
              <div className="flex-1">
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-500 h-3 rounded-full"
                    style={{ width: `${image.progress}%` }}
                  ></div>
                </div>
              </div>
              <span className="text-gray-600 font-medium">{image.progress}%</span>
            </div>
          ))}
        </div>

        {!showAllImages ? (
          <div className="mt-6 flex justify-center w-full">
            <button
              className="px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none"
              onClick={() => setShowAllImages(true)}
            >
              See All
            </button>
          </div>
        ) : (
          <div className="mt-6 flex justify-center w-full">
            <button
              className="px-6 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 focus:outline-none"
              onClick={() => setShowAllImages(false)}
            >
              Show Less
            </button>
          </div>
        )}
      </div>

      {/* Report Ready Section */}
      <div className="mt-6 text-left">
        <h2 className="text-2xl font-semibold text-gray-800 mt-10 mb-6">Your report is ready to download now</h2>

        <div className="flex justify-center space-x-4 mt-4 mb-8">
          <button className="flex items-center px-6 py-3 bg-white border border-blue-500 text-blue-500 rounded-md hover:bg-blue-100 focus:outline-none">
            <img src={previewIcon} alt="Preview Icon" className="w-5 h-5 mr-2" />
            Preview Now
          </button>
          <button className="flex items-center px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none">
            <img src={downloadIcon} alt="Download Icon" className="w-5 h-5 mr-2" />
            Download Now
          </button>
        </div>
      </div>
    </div>
  </div>

      {/* Right Sidebar */}
      <div className="relative w-full lg:w-80 md:w-[300px] bg-white p-6 border-t lg:border-t-0 lg:border-l lg:h-screen ">
        {/* Top Buttons for Large Screens */}
        <div className="hidden lg:flex items-center justify-between mb-6">
          <button className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <img
              src="/src/images/notification icon.png"
              alt="Notification"
              className="w-5 h-5"
            />
          </button>
          <button className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
            <img
              src="/src/images/setting icon.png"
              alt="Settings"
              className="w-5 h-5"
            />
          </button>
          <img
            src="/src/images/small human avatar.png"
            alt="User Avatar"
            className="w-10 h-10 rounded-full"
          />
        </div>

        {/* Profile Section for Large Screens */}
        <div className="hidden lg:block bg-blue-100 p-4 rounded-lg mb-6 text-center">
          <img
            src="/src/images/large human avatar.png"
            alt="Large Avatar"
            className="w-16 h-16 rounded-full mx-auto mb-4"
          />
          <h3 className="font-bold text-lg">Ashir Afzal</h3>
          <p className="text-sm text-gray-700">25 years old | Karachi</p>
          <p className="text-sm text-gray-700">abc clinic address hehe</p>
        </div>

        {/* Calendar Section */}
      <Calendar />


      </div>
    </div>
  );
};

export default ReportsPage;
