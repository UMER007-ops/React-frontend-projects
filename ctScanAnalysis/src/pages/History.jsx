import React from 'react';
import Sidebar from "../components/sidebar";
 
const HistoryPage = () => {
  const data = [
    { id: '#15267', name: 'Samar Khan', detected: 'Yes', nameHemorrhage: 'Intraparenchymal Hemorrhage', predictor: 100 },
    { id: '#15267', name: 'Samar Khan', detected: 'Yes', nameHemorrhage: 'Intraparenchymal Hemorrhage', predictor: 20 },
    { id: '#15267', name: 'Samar Khan', detected: 'Yes', nameHemorrhage: 'Intraparenchymal Hemorrhage', predictor: 30 },
    { id: '#15267', name: 'Ghufran Saad', detected: 'No', nameHemorrhage: 'N/A', predictor: 'N/A' },
    { id: '#15267', name: 'Samar Khan', detected: 'Yes', nameHemorrhage: 'Intraparenchymal Hemorrhage', predictor: 100 },
    { id: '#15267', name: 'Samar Khan', detected: 'Yes', nameHemorrhage: 'Intraparenchymal Hemorrhage', predictor: 20 },
    { id: '#15267', name: 'Samar Khan', detected: 'Yes', nameHemorrhage: 'Intraparenchymal Hemorrhage', predictor: 30 },
    { id: '#15267', name: 'Ghufran Saad', detected: 'No', nameHemorrhage: 'N/A', predictor: 'N/A' },
    { id: '#15267', name: 'Samar Khan', detected: 'Yes', nameHemorrhage: 'Intraparenchymal Hemorrhage', predictor: 100 },
    { id: '#15267', name: 'Samar Khan', detected: 'Yes', nameHemorrhage: 'Intraparenchymal Hemorrhage', predictor: 20 },
    { id: '#15267', name: 'Samar Khan', detected: 'Yes', nameHemorrhage: 'Intraparenchymal Hemorrhage', predictor: 30 },
    // Add more rows as needed
  ]; 

  return ( 
    <div className="flex flex-col lg:flex-row min-h-screen bg-dashboardBG"> 
      {/* Sidebar */}
      <div className="sticky top-0 lg:h-screen lg:w-64 w-full bg-white shadow-md">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 lg:p-6">
        <h1 className="text-gray-400 text-xl mb-4 ml-4">History</h1>
        <div className="overflow-x-auto">
          {/* Table Container */}
          <div className="mb-4">
            <table className="w-full text-sm border-collapse text-gray-600">
              <thead>
                <tr className="bg-white text-left text-gray-700 font-medium rounded-lg">
                  <th className="px-4 sm:px-6 py-3 border-b text-center rounded-l-lg">Patient ID</th>
                  <th className="px-4 sm:px-6 py-3 border-b text-center">Patient Name</th>
                  <th className="px-4 sm:px-6 py-3 border-b text-center">Hemorrhage Detected</th>
                  <th className="px-4 sm:px-6 py-3 border-b text-center">Hemorrhage Name</th>
                  <th className="px-4 sm:px-6 py-3 border-b text-center">Hemorrhage Predictor</th>
                  <th className="px-4 sm:px-6 py-3 border-b text-center rounded-r-lg">Actions</th>
                </tr>
              </thead>
            </table>
          </div>

          <table className="w-full text-sm border-collapse text-gray-600">
            <tbody>
              {data.map((row, index) => (
                <tr
                  key={index}
                  className={`${
                    index % 2 === 0 ? 'bg-white rounded-lg' : 'bg-blue-50'
                  }`}
                >
                  <td className="px-4 sm:px-6 py-4 border-b text-center rounded-l-lg">{row.id}</td>
                  <td className="px-4 sm:px-6 py-4 border-b text-center">{row.name}</td>
                  <td className="px-8 sm:px-20 py-4 border-b text-center">{row.detected}</td>
                  <td className="px-4 sm:px-8 py-4 border-b text-left">{row.nameHemorrhage}</td>
                  <td className="px-4 sm:px-8 py-4 border-b text-left">{row.predictor}</td>
                  <td className="px-4 py-4 border-b text-center rounded-r-lg">
                    <div className="flex justify-center items-center gap-4">
                      <img
                        src="/src/images/eye icon.png"
                        alt="View"
                        className="w-5 h-5 cursor-pointer"
                      />
                      <img
                        src="/src/images/delete icon.png"
                        alt="Delete"
                        className="w-5 h-5 cursor-pointer"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

       { /* Pagination */ }
        <div className="flex flex-wrap justify-end items-center mt-10 sm:mt-14 gap-4">
          <button className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-md hover:bg-gray-100">
            Prev
          </button>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((page) => (
              <button
                key={page}
                className={`px-3 py-2 text-sm rounded-md ${
                  page === 1
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-700 border border-gray-300 hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            ))}
          </div>
          <button className="px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-md hover:bg-gray-100">
            Next
          </button>
        </div>

      </div>
  </div>

  );
};

export default HistoryPage;
