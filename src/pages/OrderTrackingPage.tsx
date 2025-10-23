import React, { useState, useEffect } from "react";
import type { ConfirmedOrder, OrderStatus } from "../../types";

interface OrderTrackingPageProps {
  order: ConfirmedOrder;
  onUpdateStatus: (orderId: string, status: OrderStatus) => void;
  onGoToAccount: () => void;
  onContinueShopping: () => void;
}

const statuses: OrderStatus[] = ["Processing", "Shipped", "Delivered"];

const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({
  order,
  onUpdateStatus,
  onGoToAccount,
  onContinueShopping,
}) => {
  useEffect(() => {
    if (order.status === "Delivered") {
      return; // Stop if already delivered
    }

    const interval = setInterval(() => {
      const currentStatusIndex = statuses.indexOf(order.status);
      const nextStatusIndex = currentStatusIndex + 1;

      if (nextStatusIndex < statuses.length) {
        const nextStatus = statuses[nextStatusIndex];
        onUpdateStatus(order.orderId, nextStatus);
      } else {
        clearInterval(interval);
      }
    }, 3000); // Update status every 3 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, [order, onUpdateStatus]);

  const currentStatusIndex = statuses.indexOf(order.status);

  return (
    <div className="bg-white animate-fade-in-up">
      <div className="max-w-3xl mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="text-center">
          <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">
            Tracking Order
          </h1>
          <p className="mt-4 text-lg text-gray-500 font-mono">
            {order.orderId}
          </p>
        </div>

        <div className="mt-16">
          <div className="mt-8">
            <div className="flex items-center justify-between">
              {statuses.map((status, index) => (
                <div key={status} className="flex-1 text-center">
                  <div
                    className={`mx-auto w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ease-in-out ${
                      index <= currentStatusIndex
                        ? "bg-gray-800 text-white shadow-lg scale-110"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    &#10003;
                  </div>
                  <p
                    className={`mt-2 text-sm font-medium transition-colors duration-500 ${
                      index <= currentStatusIndex
                        ? "text-gray-800"
                        : "text-gray-500"
                    }`}
                  >
                    {status}
                  </p>
                </div>
              ))}
            </div>
            <div className="relative mt-4">
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 rounded-full"></div>
              <div
                className="absolute top-1/2 left-0 h-1 bg-gray-800 -translate-y-1/2 rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${
                    (currentStatusIndex / (statuses.length - 1)) * 100
                  }%`,
                }}
              ></div>
            </div>
          </div>
          <div className="mt-12 text-center text-gray-600">
            <p>Order placed on: {order.date}</p>
            <p className="mt-1">Estimated delivery: In 3-5 business days</p>
          </div>

          <div className="mt-16 border-t border-gray-200 pt-8 flex flex-col sm:flex-row-reverse sm:items-center sm:justify-between gap-4">
            <button
              onClick={onGoToAccount}
              className="w-full sm:w-auto bg-gray-800 border border-transparent rounded-md shadow-sm py-3 px-6 text-base font-medium text-white hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800"
            >
              Back to My Account
            </button>
            <button
              onClick={onContinueShopping}
              className="w-full sm:w-auto bg-white border border-gray-300 rounded-md shadow-sm py-3 px-6 text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
