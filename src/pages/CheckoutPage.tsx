import React from "react";
import type { BagItem } from "../../types";
import ImageWithSkeleton from "../components/ImageWithSkeleton";
import { formatPrice } from "../../utils";

interface CheckoutPageProps {
  bagItems: BagItem[];
  onPlaceOrder: () => void;
}

const CheckoutPage: React.FC<CheckoutPageProps> = ({
  bagItems,
  onPlaceOrder,
}) => {
  const subtotal = bagItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const total = subtotal; // Assuming no taxes/shipping for now

  return (
    <div className="bg-gray-50 animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <main className="lg:flex lg:flex-row-reverse lg:gap-x-12 xl:gap-x-16">
          {/* Order summary */}
          <aside className="lg:w-1/3 lg:sticky lg:top-24">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-lg font-medium text-gray-900">
                Order summary
              </h2>
              <ul role="list" className="my-6 divide-y divide-gray-200">
                {bagItems.map((item) => (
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

              <dl className="space-y-4 border-t border-gray-200 pt-6">
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-gray-600">Subtotal</dt>
                  <dd className="text-sm font-medium text-gray-900">
                    {formatPrice(subtotal)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-sm text-gray-600">Shipping</dt>
                  <dd className="text-sm font-medium text-gray-900">
                    {formatPrice(0)}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                  <dt className="text-base font-medium text-gray-900">
                    Order total
                  </dt>
                  <dd className="text-base font-medium text-gray-900">
                    {formatPrice(total)}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>

          {/* Checkout Details */}
          <div className="flex-1 mt-16 lg:mt-0">
            <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">
              Checkout
            </h1>
            <div className="mt-12 space-y-10">
              {/* Shipping Information */}
              <section>
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-medium text-gray-900">
                    Shipping information
                  </h2>
                  <button
                    type="button"
                    className="text-sm font-medium text-gray-600 hover:text-gray-900 hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="mt-4 bg-white border border-gray-200 rounded-lg p-4 text-sm">
                  <p className="font-medium text-gray-800">Jane Doe</p>
                  <p className="text-gray-600">123 Maple Street</p>
                  <p className="text-gray-600">Anytown, USA 12345</p>
                </div>
              </section>

              {/* Payment Information */}
              <section className="border-t border-gray-200 pt-10">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-medium text-gray-900">
                    Payment details
                  </h2>
                  <button
                    type="button"
                    className="text-sm font-medium text-gray-600 hover:text-gray-900 hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="mt-4 bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-x-4 text-sm">
                  <svg
                    className="w-10 h-10 text-gray-400"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 21z"
                    />
                  </svg>
                  <div>
                    <p className="font-medium text-gray-800">
                      Visa ending in 1234
                    </p>
                    <p className="text-gray-600">Expires 12 / 2025</p>
                  </div>
                </div>
              </section>

              <div className="pt-10 border-t border-gray-200">
                <button
                  type="button"
                  onClick={onPlaceOrder}
                  className="w-full bg-gray-800 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-gray-800"
                >
                  Place Order
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CheckoutPage;
