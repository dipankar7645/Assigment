import React from "react";
import {
  Wallet,
  Tag,
  ArrowUpCircle,
} from "lucide-react";

const OrderSummary = () => {
  return (
    <div className="w-full max-w-[380px] bg-white border border-gray-200">

      <div className="p-5">

        <h2 className="text-[28px] font-bold text-gray-800 mb-5">
          Order Summary
        </h2>

        <div className="border border-gray-200 p-5 flex justify-between items-start">

          <div>
            <h1 className="text-[42px] font-bold text-gray-900 leading-none">
              ₹4,999
              <span className="text-base text-gray-500 font-medium">
                /month
              </span>
            </h1>

            <p className="text-sm text-gray-500 mt-3">
              Includes 5,000 credits/mo.
            </p>
          </div>

          <div className="text-right">
            <p className="text-[11px] tracking-[2px] text-blue-500 font-bold">
              SELECTED PLAN
            </p>

            <h3 className="text-[28px] font-bold text-gray-800 mt-1">
              Startup
            </h3>
          </div>
        </div>

        <button className="w-full mt-5 h-[50px] border border-gray-200 flex items-center justify-center gap-2 text-blue-500 font-semibold hover:bg-blue-50 transition">

          <ArrowUpCircle size={18} />

          Upgrade to Growth Plan
        </button>
      </div>

      <div className="border-t border-gray-200 bg-gray-50 p-5">

        <div className="bg-white border border-gray-200 p-4">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-3">

              <Wallet
                size={20}
                className="text-blue-500"
              />

              <div>
                <h4 className="font-semibold text-gray-800">
                  Wallet Balance
                </h4>

                <p className="text-sm text-gray-500">
                  ₹500.00 available
                </p>
              </div>
            </div>

            <button className="text-blue-500 font-semibold">
              Apply
            </button>
          </div>

          <div className="mt-6">

            <div className="flex items-center gap-2 text-gray-700 font-semibold mb-4">

              <Tag size={18} />

              Apply Coupon
            </div>

            <div className="flex gap-2 mb-4">

              <input
                type="text"
                placeholder="Enter coupon code"
                className="flex-1 h-[42px] border border-gray-300 px-4 text-sm outline-none"
              />

              <button className="px-4 bg-blue-500 text-white text-sm font-medium hover:bg-blue-600">
                Apply
              </button>
            </div>

            <div className="border-2 border-blue-500 p-4 flex justify-between items-center mb-3">

              <div>
                <h4 className="font-bold text-gray-800">
                  WELCOME20
                </h4>

                <p className="text-xs text-gray-500 mt-1">
                  20% off on your first month
                </p>
              </div>

              <input
                type="radio"
                checked
                readOnly
                className="w-4 h-4"
              />
            </div>

            <div className="border border-gray-300 p-4 flex justify-between items-center">

              <div>
                <h4 className="font-bold text-gray-800">
                  ANNUAL50
                </h4>

                <p className="text-xs text-gray-500 mt-1">
                  50% off on annual plans
                </p>
              </div>

              <input
                type="radio"
                readOnly
                className="w-4 h-4"
              />
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-4">

          <div className="flex justify-between text-gray-600 text-sm">
            <span>Subtotal</span>
            <span>₹14,999.00</span>
          </div>

          <div className="flex justify-between text-gray-600 text-sm">
            <span>Tax (18% GST)</span>
            <span>₹1,079.64</span>
          </div>

          <div className="flex justify-between items-center pt-2">

            <h3 className="text-[24px] font-bold text-gray-800">
              Total due today
            </h3>

            <h2 className="text-[36px] font-bold text-blue-600">
              ₹16,078.64
            </h2>
          </div>

          <button className="w-full h-[54px] bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold transition">
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;