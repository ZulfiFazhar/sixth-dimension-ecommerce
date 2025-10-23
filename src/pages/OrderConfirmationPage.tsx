import React from "react";
import type { ConfirmedOrder } from "../../types";
import { CheckIcon } from "../components/icons";
import ImageWithSkeleton from "../components/ImageWithSkeleton";
import { formatPrice } from "../../utils";

interface OrderConfirmationPageProps {
  order: ConfirmedOrder;
  onContinueShopping: () => void;
  onTrackOrder: (orderId: string) => void;
}

const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({
  order,
  onContinueShopping,
  onTrackOrder,
}) => {
  return (
    <div className="bg-white animate-fade-in-up">
      <div className="max-w-3xl mx-auto px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-xl">
          <div className="flex items-center gap-x-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckIcon className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">
              Thank you for your order!
            </h1>
          </div>
          <p className="mt-2 text-base text-gray-500">
            We've received your order and will start processing it soon.
          </p>

          <div className="mt-8 bg-gray-800 text-white rounded-lg p-6 text-center">
            <dl>
              <dt className="text-sm font-medium text-gray-300 uppercase tracking-widest">
                Your Order ID
              </dt>
              <dd className="mt-2 font-mono text-3xl font-bold tracking-widest">
                {order.orderId}
              </dd>
            </dl>
          </div>

          <dl className="mt-8 text-sm font-medium">
            <dt className="text-gray-900">Order total</dt>
            <dd className="text-gray-900 mt-2 text-2xl font-bold">
              {formatPrice(order.total)}
            </dd>
          </dl>

          <section
            aria-labelledby="order-heading"
            className="mt-10 border-t border-gray-200"
          >
            <h2 id="order-heading" className="sr-only">
              Your order
            </h2>
            <ul role="list" className="divide-y divide-gray-200">
              {order.items.map((item) => (
                <li key={item.id} className="flex py-6">
                  <div className="flex-shrink-0 w-20 h-20 border border-gray-200 rounded-md overflow-hidden">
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

          <div className="mt-10 grid grid-cols-1 gap-y-4 sm:grid-cols-2 sm:gap-x-4">
            <button
              onClick={onContinueShopping}
              className="w-full bg-gray-800 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-gray-800"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => onTrackOrder(order.orderId)}
              className="w-full bg-white border border-gray-300 rounded-md shadow-sm py-3 px-4 text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800"
            >
              Track Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;
