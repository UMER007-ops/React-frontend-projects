import React, { useState } from "react";
import Sidebar from "../components/sidebar";

const Settings = () => {
  const [profilePicture, setProfilePicture] = useState(null);
  const [emailNotification, setEmailNotification] = useState(false);
  const handleProfilePictureUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePicture(URL.createObjectURL(file)); 
    }
  };
  const handleProfilePictureDelete = () => {
    setProfilePicture(null);
  };
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-dashboardBG">
      {/* Left Sidebar Component */}
      <aside className="sticky top-0 lg:h-screen lg:w-64 w-full bg-white shadow-md"><Sidebar /></aside>
      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-4 xl:p-4">
        <div className="bg-blue-50 py-3">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Settings</h1>
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search settings..."
                className="border border-gray-300 rounded-full py-2 pl-4 pr-10 text-sm text-gray-600 focus:outline-none focus:ring focus:ring-blue-300 w-full"
                style={{
                  backgroundImage: `url('/src/images/search Icon.png')`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 12px center",
                  backgroundSize: "16px", // Adjust the size of the image
                }}
              />
            </div>
          </div>
          <hr className="border-t border-gray-300 mt-3" />
        </div>
        <section className="-mt-2">
  <div className="bg-blue-50 py-6 px-4">
    {/* Header Section */}
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-lg font-semibold text-gray-900">Your Profile</h2>
      <button className="bg-blue-500 text-white px-6 py-2 mr-14 rounded-full hover:bg-blue-600">Edit</button>
    </div>
    <p className="text-sm text-gray-500 mb-6 -mt-6">Please update your profile settings here</p>
    <hr className="border-t border-gray-300 mb-6" />
    {/* Email Section */}
    <div className="space-y-6">
      {/* Email Section */}
      <div className="flex items-center gap-4 sm:gap-6 md:gap-16">
        <label className="text-sm font-medium text-gray-700 w-32">Email</label>
        <input
          type="email"
          defaultValue="ashir.afzal@medivisional.com"
          className="border border-gray-300 rounded-full p-2.5 w-full sm:w-[467px] text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
        />
      </div>
      <hr className="border-t border-gray-300" />
      {/* Phone Section */}
      <div className="flex items-center gap-4 sm:gap-6 md:gap-16 mt-6">
        <label className="text-sm font-medium text-gray-700 w-32">Phone Number</label>
        {/* Country Code and Phone Number Input Container */}
        <div className="flex items-center border border-gray-300 rounded-full overflow-hidden w-full sm:w-auto">
          {/* Country Code Dropdown */}
          <div className="flex items-center bg-gray-100 border-r border-gray-300">
            <img
              src="/src/images/pakistan flag.png"
              alt="Country Flag"
              className="w-5 h-5 ml-2"
            />
            <select
              className="text-sm bg-transparent focus:outline-none ml-2"
              defaultValue="+92"
            >
              <option value="+92">+92</option>
              <option value="+1">+1</option>
              <option value="+44">+44</option>
              {/* Add more country codes as needed */}
            </select>
          </div>
          {/* Phone Number Input */}
          <input
            type="text"
            defaultValue="3313299229"
            className="p-2.5 flex-1 text-sm text-gray-900 w-full sm:w-96 focus:outline-none"
          />
        </div>
      </div>
      <hr className="border-t border-gray-300 mt-6" />
    </div>
    {/* Profile Picture Section */}
    <div className="flex items-center gap-4 sm:gap-[150px] md:gap-[100px]">
      <label className="block text-sm font-medium">Profile Picture</label>
      {profilePicture ? (
        <div className="flex items-center gap-4 mt-4">
          <img
            src={profilePicture}
            alt="Profile"
            className="w-16 h-16 rounded-full object-cover"
          />
          <button
            onClick={handleProfilePictureDelete}
            className="text-red-500 hover:underline"
          >
            Delete
          </button>
          <label
            htmlFor="upload-profile"
            className="text-blue-500 hover:underline cursor-pointer"
          >
            Edit
          </label>
          <input
            id="upload-profile"
            type="file"
            className="hidden"
            onChange={handleProfilePictureUpload}
          />
        </div>
      ) : (
        <div className="flex items-center gap-4 mt-4">
          <img
            src="/src/images/profile picture empty state.png"
            alt="Empty State"
            className="w-16 h-16 rounded-full object-cover"
          />
          <label
            htmlFor="upload-profile"
            className="text-blue-500 hover:underline cursor-pointer"
          >
            Add
          </label>
          <input
            id="upload-profile"
            type="file"
            className="hidden"
            onChange={handleProfilePictureUpload}
          />
        </div>
      )}
    </div>
    <hr className="border-t border-gray-300 mt-6 mb-6" />
    {/* Biography Section */}
    <div className="flex items-center gap-4 sm:gap-24 md:gap-[125px]">
      <label className="block text-sm font-medium">Biography</label>
      <div className="w-full">
        <textarea
          className="border rounded-xl p-2 w-full sm:w-[470px] focus:outline-none focus:ring h-48 overflow-hidden"
          maxLength={325}
          defaultValue="I am a dedicated radiologist with years of experience specializing in advanced imaging techniques such as MRI, CT, and ultrasound. I am passionate about providing accurate diagnoses to support effective treatment planning and patient care. With a degree in medicine, I have contributed to research publications and advancements in radiology."
        ></textarea>
        <p className="text-right text-sm text-gray-500 mt-1">325 characters remaining</p>
      </div>
    </div>
    <hr className="border-t border-gray-300 mt-6 mb-6" />
    {/* Notifications Section */}
    <div className="flex items-center gap-4 sm:gap-20 md:gap-[115px]">
      <label className="block text-sm font-medium">Notifications</label>
      <div className="flex items-center gap-2">
        <input
          type="radio"
          id="email-notifications"
          checked={emailNotification}
          onChange={() => setEmailNotification(!emailNotification)}
          className="w-5 h-5 rounded-full"
        />
        <label htmlFor="email-notifications" className="text-sm font-medium">
          Email Notification
        </label>
      </div>
    </div>
    <hr className="border-t border-gray-300 mt-6 mb-6" />
    {/* Memory Section */}
    <div className="flex items-center justify-between gap-4 sm:gap-24 md:gap-48">
      <div className="flex items-center gap-4 sm:gap-24 md:gap-48">
        <label className="block text-sm font-medium">Memory</label>
        <div className="w-40 sm:w-64 md:w-80">
          <p className="text-sm text-gray-900 text-center mb-2">55 MB of 100 MB used</p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full" style={{ width: "55%" }}></div>
          </div>
        </div>
      </div>
      <img
        src="/src/images/delete icon.png"
        alt="Delete"
        className="w-6 h-6 cursor-pointer"
      />
    </div>
    <hr className="border-t border-gray-300 mt-6 mb-6" />
    {/* Buttons Section */}
    <div className="flex justify-end gap-4 mt-8 flex-wrap sm:flex-nowrap">
      <button className="border rounded-full px-4 py-2 hover:bg-gray-100 flex items-center gap-2">
        <span>&#x2716;</span> Cancel
      </button>
      <button className="bg-blue-500 text-white rounded-full px-4 py-2 hover:bg-blue-600 flex items-center gap-2">
        <span>&#x2714;</span> Save
      </button>
    </div>
  </div>
</section>

      </main>
    </div>
  );
};
export default Settings;
