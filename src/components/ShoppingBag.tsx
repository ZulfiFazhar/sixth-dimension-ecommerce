import React from "react";
import type { BagItem } from "../../types";
import { TrashIcon } from "./icons";
import ImageWithSkeleton from "./ImageWithSkeleton";
import { formatPrice } from "../../utils";

interface ShoppingBagProps {
  bagItems: BagItem[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onContinueShopping: () => void;
  onCheckout: () => void;
}

const ShoppingBag: React.FC<ShoppingBagProps> = ({
  bagItems,
  onUpdateQuantity,
  onRemoveItem,
  onContinueShopping,
  onCheckout,
}) => {
  const subtotal = bagItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const total = subtotal; // Assuming no taxes/shipping for now

  if (bagItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-24 px-4 sm:px-6 lg:px-8 animate-fade-in-up">
        <h2 className="text-2xl font-serif font-bold text-gray-900">
          Your bag is empty
        </h2>
        <p className="mt-2 text-base text-gray-500">
          Looks like you haven't added anything to your bag yet.
        </p>
        <button
          onClick={onContinueShopping}
          className="mt-6 inline-block bg-gray-800 text-white font-semibold py-3 px-8 border border-transparent rounded-md hover:bg-gray-900 transition duration-300"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">
          Shopping Bag
        </h1>
        <form
          className="mt-12 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-12 xl:gap-x-16"
          onSubmit={(e) => {
            e.preventDefault();
            onCheckout();
          }}
        >
          <section aria-labelledby="cart-heading" className="lg:col-span-7">
            <h2 id="cart-heading" className="sr-only">
              Items in your shopping cart
            </h2>
            <ul
              role="list"
              className="border-t border-b border-gray-200 divide-y divide-gray-200"
            >
              {bagItems.map((item) => (
                <li key={item.id} className="flex py-6 sm:py-10">
                  <div className="flex-shrink-0">
                    <ImageWithSkeleton
                      src={item.product.imageUrls[0]}
                      alt={item.product.name}
                      className="w-24 h-24 rounded-md object-center object-cover sm:w-48 sm:h-48"
                    />
                  </div>
                  <div className="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                    <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                      <div>
                        <div className="flex justify-between">
                          <h3 className="text-sm">
                            <a
                              href="#"
                              onClick={(e) => e.preventDefault()}
                              className="font-medium text-gray-700 hover:text-gray-800"
                            >
                              {item.product.name}
                            </a>
                          </h3>
                        </div>
                        <div className="mt-1 flex text-sm">
                          <p className="text-gray-500">{item.selectedColor}</p>
                          <p className="ml-4 pl-4 border-l border-gray-200 text-gray-500">
                            {item.selectedSize}
                          </p>
                        </div>
                        <p className="mt-1 text-sm font-medium text-gray-900">
                          {formatPrice(item.product.price)}
                        </p>
                      </div>
                      <div className="mt-4 sm:mt-0 sm:pr-9">
                        <div className="flex items-center">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.id, item.quantity - 1)
                            }
                            className="w-8 h-8 flex items-center justify-center border rounded-md text-gray-600 hover:bg-gray-50"
                          >
                            -
                          </button>
                          <span className="w-12 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.id, item.quantity + 1)
                            }
                            className="w-8 h-8 flex items-center justify-center border rounded-md text-gray-600 hover:bg-gray-50"
                          >
                            +
                          </button>
                        </div>
                        <div className="absolute top-0 right-0">
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            className="-m-2 p-2 inline-flex text-gray-400 hover:text-gray-500"
                          >
                            <span className="sr-only">Remove</span>
                            <TrashIcon className="h-5 w-5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Order summary */}
          <section
            aria-labelledby="summary-heading"
            className="mt-16 bg-gray-50 rounded-lg px-4 py-6 sm:p-6 lg:p-8 lg:mt-0 lg:col-span-5 lg:sticky lg:top-24"
          >
            <h2
              id="summary-heading"
              className="text-lg font-medium text-gray-900"
            >
              Order summary
            </h2>
            <dl className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <dt className="text-sm text-gray-600">Subtotal</dt>
                <dd className="text-sm font-medium text-gray-900">
                  {formatPrice(subtotal)}
                </dd>
              </div>
              {/* Add shipping/taxes here if needed */}
              <div className="border-t border-gray-200 pt-4 flex items-center justify-between">
                <dt className="text-base font-medium text-gray-900">
                  Order total
                </dt>
                <dd className="text-base font-medium text-gray-900">
                  {formatPrice(total)}
                </dd>
              </div>
            </dl>
            <div className="mt-6">
              <button
                type="submit"
                className="w-full bg-gray-800 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-gray-800"
              >
                Checkout
              </button>
            </div>
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={onContinueShopping}
                className="text-sm font-medium text-gray-600 hover:text-gray-800"
              >
                Continue Shopping
              </button>
            </div>
          </section>
        </form>
      </div>
    </div>
  );
};

export default ShoppingBag;
