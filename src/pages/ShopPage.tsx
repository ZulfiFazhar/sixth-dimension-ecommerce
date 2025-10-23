import React from "react";
import type { Product } from "../../types";
import ProductGrid from "../components/ProductGrid";

interface ShopPageProps {
  title: string;
  products: Product[];
  onProductSelect: (id: number) => void;
  onBack: () => void;
  wishlist?: number[];
  onToggleWishlist?: (productId: number) => void;
}

const ShopPage: React.FC<ShopPageProps> = ({
  title,
  products,
  onProductSelect,
  onBack,
  wishlist,
  onToggleWishlist,
}) => {
  return (
    <div className="animate-fade-in-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <button
          onClick={onBack}
          className="text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          &larr; Back to Shop
        </button>
      </div>
      <ProductGrid
        title={title}
        products={products}
        onProductSelect={onProductSelect}
        wishlist={wishlist}
        onToggleWishlist={onToggleWishlist}
      />
    </div>
  );
};
export default ShopPage;
