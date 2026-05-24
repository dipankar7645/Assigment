import React from "react";

import Navbar from "./components/Navbar";
import BillingForm from "./components/BillingForm";
import OrderSummary from "./components/OrderSummary";

function App() {
  return (
    <div className="bg-[#f3f3f3] min-h-screen">
      <Navbar />

      <div className="ml-20 p-8">
        <button className="text-gray-500 mb-5 hover:text-black">
          ← Back to plans
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <BillingForm />
          </div>

          <div>
            <OrderSummary />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
