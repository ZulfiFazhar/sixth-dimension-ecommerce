import React from "react";
import type { ConfirmedOrder } from "../../types";
import ImageWithSkeleton from "../components/ImageWithSkeleton";
import { formatPrice } from "../../utils";

interface ProfilePageProps {
  orderHistory: ConfirmedOrder[];
  onContinueShopping: () => void;
  onViewOrderDetails: (orderId: string) => void;
  onTrackOrder: (orderId: string) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({
  orderHistory,
  onContinueShopping,
  onViewOrderDetails,
  onTrackOrder,
}) => {
  return (
    <div className="bg-gray-50 animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl mb-12">
          My Account
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Personal Information */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Personal Information
              </h2>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-500">Name</dt>
                  <dd className="text-gray-800 font-medium">Jane Doe</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Email</dt>
                  <dd className="text-gray-800 font-medium">
                    jane.doe@example.com
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Member Since</dt>
                  <dd className="text-gray-800 font-medium">January 2024</dd>
                </div>
              </dl>
              <button className="mt-6 w-full text-sm text-center text-gray-600 hover:text-gray-900 hover:underline">
                Edit Information
              </button>
            </div>
          </div>

          {/* Order History */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Order History
            </h2>
            {orderHistory.length === 0 ? (
              <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                <h3 className="text-lg font-medium text-gray-900">
                  No past orders
                </h3>
                <p className="mt-1 text-sm text-gray-500">
                  You haven't placed any orders with us yet.
                </p>
                <button
                  onClick={onContinueShopping}
                  className="mt-6 inline-block bg-gray-800 text-white font-semibold py-2 px-6 border border-transparent rounded-md hover:bg-gray-900 transition duration-300"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {orderHistory.map((order) => (
                  <div
                    key={order.orderId}
                    className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
                  >
                    <div className="flex justify-between items-start flex-wrap gap-4 mb-4">
                      <div>
                        <h3 className="text-base font-semibold text-gray-900">
                          Order ID:{" "}
                          <span className="font-mono">{order.orderId}</span>
                        </h3>
                        <p className="text-sm text-gray-500">
                          Placed on {order.date}
                        </p>
                      </div>
                      <div>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            order.status === "Delivered"
                              ? "bg-green-100 text-green-800"
                              : order.status === "Shipped"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {order.status}
                        </span>
                        <p className="text-base font-semibold text-gray-900 text-right mt-1">
                          Total: {formatPrice(order.total)}
                        </p>
                      </div>
                    </div>
                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex -space-x-4">
                        {order.items.slice(0, 5).map((item) => (
                          <ImageWithSkeleton
                            key={item.id}
                            src={item.product.imageUrls[0]}
                            alt={item.product.name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-white"
                          />
                        ))}
                        {order.items.length > 5 && (
                          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-500 border-2 border-white">
                            +{order.items.length - 5}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="mt-4 flex justify-end items-center gap-x-4">
                      <button
                        onClick={() => onTrackOrder(order.orderId)}
                        className="text-sm font-medium text-gray-600 hover:text-gray-900 hover:underline"
                      >
                        Track Order
                      </button>
                      <button
                        onClick={() => onViewOrderDetails(order.orderId)}
                        className="text-sm font-medium text-gray-600 hover:text-gray-900 hover:underline"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
