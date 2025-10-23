import React, { useState } from "react";
import type { Product } from "../../types";
import { TrashIcon } from "../components/icons";
import ImageWithSkeleton from "../components/ImageWithSkeleton";
import { formatPrice } from "../../utils";

interface WishlistPageProps {
  wishlistProducts: Product[];
  onRemoveFromWishlist: (productId: number) => void;
  onProductSelect: (id: number) => void;
  onContinueShopping: () => void;
}

const WishlistPage: React.FC<WishlistPageProps> = ({
  wishlistProducts,
  onRemoveFromWishlist,
  onProductSelect,
  onContinueShopping,
}) => {
  const [removingProductId, setRemovingProductId] = useState<number | null>(
    null
  );

  const handleRemove = (productId: number) => {
    setRemovingProductId(productId);
    setTimeout(() => {
      onRemoveFromWishlist(productId);
    }, 400); // Animation duration
  };

  if (wishlistProducts.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-24 px-4 sm:px-6 lg:px-8 animate-fade-in-up">
        <h2 className="text-2xl font-serif font-bold text-gray-900">
          Your wishlist is empty
        </h2>
        <p className="mt-2 text-base text-gray-500">
          Save your favorite items here to shop them later.
        </p>
        <button
          onClick={onContinueShopping}
          className="mt-6 inline-block bg-gray-800 text-white font-semibold py-3 px-8 border border-transparent rounded-md hover:bg-gray-900 transition duration-300"
        >
          Discover Products
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">
          My Wishlist
        </h1>
        <div className="mt-12">
          <ul
            role="list"
            className="border-t border-gray-200 divide-y divide-gray-200"
          >
            {wishlistProducts.map((product) => (
              <li
                key={product.id}
                className={`flex py-6 transition-all duration-400 ease-in-out ${
                  removingProductId === product.id
                    ? "animate-fade-out-shrink"
                    : ""
                }`}
              >
                <div className="flex-shrink-0">
                  <ImageWithSkeleton
                    src={product.imageUrls[0]}
                    alt={product.name}
                    className="w-24 h-24 rounded-md object-center object-cover sm:w-48 sm:h-48"
                  />
                </div>
                <div className="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                  <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                    <div>
                      <div className="flex justify-between">
                        <h3 className="text-lg font-medium text-gray-800">
                          <button
                            onClick={() => onProductSelect(product.id)}
                            className="hover:underline"
                          >
                            {product.name}
                          </button>
                        </h3>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">
                        {product.category}
                      </p>
                      <p className="mt-2 text-lg font-semibold text-gray-900">
                        {formatPrice(product.price)}
                      </p>
                    </div>
                    <div className="mt-4 sm:mt-0 sm:pr-9">
                      <div className="flex flex-col items-end h-full justify-between">
                        <button
                          type="button"
                          onClick={() => onProductSelect(product.id)}
                          className="w-full max-w-[150px] bg-gray-800 border border-transparent rounded-md shadow-sm py-2 px-4 text-sm font-medium text-white hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800"
                        >
                          View Product
                        </button>
                      </div>
                      <div className="absolute top-0 right-0">
                        <button
                          type="button"
                          onClick={() => handleRemove(product.id)}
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
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;
