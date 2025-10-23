import React from "react";
import type { Product } from "../../types";
import { HeartIcon, SolidHeartIcon } from "./icons";
import ImageWithSkeleton from "./ImageWithSkeleton";
import { formatPrice } from "../../utils";

interface ProductCardProps {
  product: Product;
  onSelect: (id: number) => void;
  wishlist: number[];
  onToggleWishlist: (productId: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  wishlist,
  onToggleWishlist,
}) => {
  const isInWishlist = wishlist.includes(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onToggleWishlist(product.id);
  };

  const handleSelect = (e: React.MouseEvent) => {
    e.preventDefault();
    onSelect(product.id);
  };

  return (
    <div className="group relative" onClick={handleSelect}>
      <div className="w-full min-h-80 bg-gray-200 aspect-square rounded-md overflow-hidden group-hover:opacity-75 lg:h-80 lg:aspect-auto transition-opacity duration-300">
        <ImageWithSkeleton
          src={product.imageUrls[0]}
          alt={product.name}
          className="w-full h-full object-center object-cover lg:w-full lg:h-full"
        />
      </div>

      {product.isNew && (
        <div className="absolute top-3 left-3 bg-white text-gray-900 text-xs font-semibold px-2 py-1 rounded animate-pulse-badge pointer-events-none z-10">
          NEW
        </div>
      )}

      <button
        onClick={handleWishlistToggle}
        className="absolute top-3 right-3 text-gray-800 bg-white/70 backdrop-blur-sm rounded-full p-1.5 hover:scale-110 transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-gray-800 z-10"
        aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
      >
        {isInWishlist ? (
          <SolidHeartIcon className="w-5 h-5 text-red-500" />
        ) : (
          <HeartIcon className="w-5 h-5" />
        )}
      </button>

      <div className="mt-4 flex justify-between">
        <div>
          <h3 className="text-sm text-gray-700">
            <span aria-hidden="true" className="absolute inset-0" />
            {product.name}
          </h3>
          <p className="mt-1 text-sm text-gray-500">{product.category}</p>
        </div>
        <p className="text-sm font-medium text-gray-900">
          {formatPrice(product.price)}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
