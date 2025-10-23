import React from "react";
import type { ConfirmedOrder } from "../../types";
import ImageWithSkeleton from "../components/ImageWithSkeleton";
import { formatPrice } from "../../utils";

interface OrderDetailsPageProps {
  order: ConfirmedOrder;
  onBack: () => void;
}

const OrderDetailsPage: React.FC<OrderDetailsPageProps> = ({
  order,
  onBack,
}) => {
  return (
    <div className="bg-white animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={onBack}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 mb-6"
          >
            &larr; Back to My Account
          </button>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-serif font-bold tracking-tight text-gray-900 sm:text-3xl">
                Order Details
              </h1>
              <p className="mt-2 text-base text-gray-500">
                Order{" "}
                <span className="font-mono text-gray-800">{order.orderId}</span>{" "}
                placed on {order.date}
              </p>
            </div>
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                order.status === "Delivered"
                  ? "bg-green-100 text-green-800"
                  : order.status === "Shipped"
                  ? "bg-blue-100 text-blue-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              {order.status}
            </span>
          </div>

          <section
            aria-labelledby="order-heading"
            className="mt-10 border-t border-gray-200"
          >
            <ul role="list" className="divide-y divide-gray-200">
              {order.items.map((item) => (
                <li key={item.id} className="flex py-6">
                  <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                    <ImageWithSkeleton
                      src={item.product.imageUrls[0]}
                      alt={item.product.name}
                      className="w-full h-full object-center object-cover"
                    />
                  </div>
                  <div className="ml-4 flex-1 flex flex-col">
                    <div>
                      <div className="flex justify-between text-base font-medium text-gray-900">
                        <h3>{item.product.name}</h3>
                        <p className="ml-4">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">
                        {item.selectedColor}, {item.selectedSize}
                      </p>
                    </div>
                    <div className="flex-1 flex items-end justify-between text-sm">
                      <p className="text-gray-500">Qty {item.quantity}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Cost Summary */}
          <section className="mt-10 border-t border-gray-200 pt-6">
            <h2 className="text-lg font-medium text-gray-900">Cost Summary</h2>
            <dl className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <dt className="text-sm text-gray-600">Subtotal</dt>
                <dd className="text-sm font-medium text-gray-900">
                  {formatPrice(order.total)}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-sm text-gray-600">Shipping</dt>
                <dd className="text-sm font-medium text-gray-900">
                  {formatPrice(0)}
                </dd>
              </div>
              <div className="border-t border-gray-200 pt-4 flex items-center justify-between">
                <dt className="text-base font-medium text-gray-900">
                  Order total
                </dt>
                <dd className="text-base font-medium text-gray-900">
                  {formatPrice(order.total)}
                </dd>
              </div>
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsPage;
