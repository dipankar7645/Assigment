import React from "react";

const BillingForm = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <h2 className="text-2xl font-semibold mb-6">Review your details</h2>

      <h3 className="font-semibold mb-6">Billing Information</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
 
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Company Name
          </label>

          <input
            type="text"
            placeholder="dipankar"
            className="w-full border border-gray-300 p-3 rounded-md outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>

          <input
            type="email"
            placeholder="dipankar.kumar@gmail.com"
            className="w-full border border-gray-300 p-3 rounded-md outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            GST Number
            <span className="text-gray-400 text-xs ml-1">(Optional)</span>
          </label>

          <input
            type="text"
            placeholder=" GST number"
            className="w-full border border-gray-300 p-3 rounded-md outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            PAN Number
            <span className="text-gray-400 text-xs ml-1">(Optional)</span>
          </label>

          <input
            type="text"
            placeholder=" PAN number"
            className="w-full border border-gray-300 p-3 rounded-md outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Premise / House No.
          </label>

          <input
            type="text"
            placeholder="Premise / House No."
            className="w-full border border-gray-300 p-3 rounded-md outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Street
          </label>

          <input
            type="text"
            placeholder=" street"
            className="w-full border border-gray-300 p-3 rounded-md outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            State
          </label>

          <select className="w-full border border-gray-300 p-3 rounded-md outline-none focus:border-blue-500">
            <option>Select state</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            City
          </label>

          <select className="w-full border border-gray-300 p-3 rounded-md outline-none focus:border-blue-500">
            <option>Select city</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Country
          </label>

          <input
            type="text"
            placeholder=" India"
            className="w-full border border-gray-300 p-3 rounded-md outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Pin Code
          </label>

          <input
            type="text"
            placeholder="pincode"
            className="w-full border border-gray-300 p-3 rounded-md outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-end gap-4 mt-8">
        <button className="px-5 py-3 border border-gray-300 rounded-md hover:bg-gray-100">
          Cancel
        </button>

        <button className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md">
          Save Details
        </button>
      </div>
    </div>
  );
};

export default BillingForm;
