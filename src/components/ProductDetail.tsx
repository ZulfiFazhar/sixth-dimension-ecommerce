import React, { useState } from "react";
import type { Product } from "../../types";
import { ShoppingBagIcon, CheckIcon, HeartIcon, SolidHeartIcon } from "./icons";
import ProductCard from "./ProductCard";
import ImageWithSkeleton from "./ImageWithSkeleton";
import { formatPrice } from "../../utils";

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (
    product: Product,
    size: string,
    color: string,
    quantity: number
  ) => void;
  wishlist: number[];
  onToggleWishlist: (productId: number) => void;
  relatedProducts: Product[];
  onProductSelect: (id: number) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({
  product,
  onBack,
  onAddToCart,
  wishlist,
  onToggleWishlist,
  relatedProducts,
  onProductSelect,
}) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [validationError, setValidationError] = useState("");
  const [isAdded, setIsAdded] = useState(false);

  const handleIncrement = () => setQuantity((q) => Math.min(q + 1, 10));
  const handleDecrement = () => setQuantity((q) => Math.max(q - 1, 1));

  const handleSelectSize = (size: string) => {
    setSelectedSize(size);
    if (validationError) setValidationError("");
  };

  const handleSelectColor = (color: string) => {
    setSelectedColor(color);
    if (validationError) setValidationError("");
  };

  const handleAddToCartClick = () => {
    if (!selectedSize && !selectedColor) {
      setValidationError("Please select a size and color.");
      return;
    }
    if (!selectedSize) {
      setValidationError("Please select a size.");
      return;
    }
    if (!selectedColor) {
      setValidationError("Please select a color.");
      return;
    }

    setValidationError("");
    onAddToCart(product, selectedSize, selectedColor, quantity);

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const isInWishlist = wishlist.includes(product.id);

  return (
    <div className="bg-white animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumbs */}
        <div className="text-sm mb-4">
          <button
            onClick={onBack}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            Home
          </button>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-500">{product.category}</span>
          <span className="mx-2 text-gray-400">/</span>
          <span className="text-gray-900 font-medium">{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          {/* Product Image Gallery */}
          <div>
            <div className="aspect-square rounded-lg overflow-hidden shadow-lg mb-4">
              <ImageWithSkeleton
                src={product.imageUrls[selectedImageIndex]}
                alt={`${product.name} - view ${selectedImageIndex + 1}`}
                className="w-full h-full object-center object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.imageUrls.map((url, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`aspect-square rounded-md overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 ${
                    selectedImageIndex === index
                      ? "ring-2 ring-offset-2 ring-gray-800"
                      : ""
                  }`}
                >
                  <ImageWithSkeleton
                    src={url}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-center object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900">
              {product.name}
            </h1>
            <p className="text-2xl lg:text-3xl text-gray-800 mt-2">
              {formatPrice(product.price)}
            </p>

            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-900">Description</h3>
              <p className="text-base text-gray-600 mt-2">
                {product.description}
              </p>
            </div>

            <div className="mt-8">
              {/* Color Selector */}
              <div>
                <h3 className="text-sm font-medium text-gray-900">Color</h3>
                <div className="flex items-center space-x-3 mt-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => handleSelectColor(color)}
                      aria-label={`Select color ${color}`}
                      className={`relative w-8 h-8 rounded-full border-2 transition-transform duration-200 ${
                        selectedColor === color
                          ? "border-gray-800 scale-110"
                          : "border-gray-200"
                      }`}
                    >
                      <span
                        className="absolute inset-0.5 rounded-full"
                        style={{
                          backgroundColor:
                            color.toLowerCase().replace(" ", "") === "white"
                              ? "#f8fafc"
                              : color.toLowerCase().replace(" ", ""),
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="mt-8">
                <h3 className="text-sm font-medium text-gray-900">Size</h3>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => handleSelectSize(size)}
                      className={`py-3 px-1 border rounded-md flex items-center justify-center text-sm font-medium uppercase transition-colors ${
                        selectedSize === size
                          ? "bg-gray-900 border-gray-900 text-white"
                          : "bg-white border-gray-300 text-gray-900 hover:bg-gray-50"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mt-8">
                <h3 className="text-sm font-medium text-gray-900 mb-2">
                  Quantity
                </h3>
                <div className="flex items-center">
                  <button
                    onClick={handleDecrement}
                    disabled={quantity === 1}
                    className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span
                    className="w-16 text-center text-lg font-medium text-gray-900"
                    aria-live="polite"
                  >
                    {quantity}
                  </span>
                  <button
                    onClick={handleIncrement}
                    disabled={quantity === 10}
                    className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <div className="flex items-center gap-x-4">
                <button
                  onClick={handleAddToCartClick}
                  disabled={isAdded}
                  className={`w-full border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white transition-all duration-300 ${
                    isAdded
                      ? "bg-green-600 cursor-default"
                      : "bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 transition-transform hover:scale-105"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <CheckIcon className="w-5 h-5 mr-2" />
                      Added!
                    </>
                  ) : (
                    <>
                      <ShoppingBagIcon className="w-5 h-5 mr-2" />
                      Add {quantity} to Bag
                    </>
                  )}
                </button>
                <button
                  onClick={() => onToggleWishlist(product.id)}
                  className="p-3 border rounded-md text-gray-700 hover:bg-gray-50 hover:text-red-500 transition-colors"
                  aria-label={
                    isInWishlist ? "Remove from wishlist" : "Add to wishlist"
                  }
                >
                  {isInWishlist ? (
                    <SolidHeartIcon className="w-6 h-6 text-red-500" />
                  ) : (
                    <HeartIcon className="w-6 h-6" />
                  )}
                </button>
              </div>
              {validationError && (
                <p
                  className="text-red-600 text-sm mt-2 text-center"
                  role="alert"
                >
                  {validationError}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* You Might Also Like Section */}
      {relatedProducts.length > 0 && (
        <div className="bg-gray-50 -mx-4 -mb-12 sm:-mx-6 lg:-mx-8 lg:-mb-12 mt-16 py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-serif font-bold tracking-tight text-center text-gray-900 mb-12">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                  onSelect={onProductSelect}
                  wishlist={wishlist}
                  onToggleWishlist={onToggleWishlist}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
