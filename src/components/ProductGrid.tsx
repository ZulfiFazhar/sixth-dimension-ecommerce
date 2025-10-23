import React from "react";
import type { Product } from "../../types";
import ProductCard from "./ProductCard";
import ProductFilters from "./ProductFilters";
import { ChevronDownIcon, ChevronUpIcon } from "./icons";

interface ProductGridProps {
  products: Product[];
  title: string;
  searchQuery?: string;
  onProductSelect: (id: number) => void;
  // Filter props are optional, only for "Shop All" grid
  showFilters?: boolean;
  toggleFilters?: () => void;
  filters?: { selectedCategory: string; selectedSize: string };
  filterHandlers?: {
    handleCategoryChange: (category: string) => void;
    handleSizeChange: (size: string) => void;
    handleClearFilters: () => void;
  };
  allCategories?: string[];
  allSizes?: string[];
  productCount?: number;
  // Sort props
  sortOption?: string;
  onSortChange?: (option: string) => void;
  // Wishlist props
  wishlist?: number[];
  onToggleWishlist?: (productId: number) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  title,
  searchQuery = "",
  onProductSelect,
  showFilters,
  toggleFilters,
  filters,
  filterHandlers,
  allCategories,
  allSizes,
  productCount,
  sortOption,
  onSortChange,
  wishlist = [],
  onToggleWishlist = () => {},
}) => {
  const isFilterable = !!toggleFilters;

  return (
    <div className="bg-white">
      <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-serif font-bold tracking-tight text-gray-900">
            {title}
          </h2>

          <div className="flex items-center space-x-4">
            {isFilterable && (
              <button
                onClick={toggleFilters}
                className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Filters
                {showFilters ? (
                  <ChevronUpIcon className="ml-1 w-5 h-5" />
                ) : (
                  <ChevronDownIcon className="ml-1 w-5 h-5" />
                )}
              </button>
            )}
          </div>
        </div>

        {isFilterable &&
          showFilters &&
          filters &&
          filterHandlers &&
          allCategories &&
          allSizes &&
          productCount !== undefined && (
            <div className="mt-8 transition-all duration-300 ease-in-out">
              <ProductFilters
                categories={allCategories}
                sizes={allSizes}
                selectedCategory={filters.selectedCategory}
                onCategoryChange={filterHandlers.handleCategoryChange}
                selectedSize={filters.selectedSize}
                onSizeChange={filterHandlers.handleSizeChange}
                onClearFilters={filterHandlers.handleClearFilters}
                productCount={productCount}
                sortOption={sortOption}
                onSortChange={onSortChange}
              />
            </div>
          )}

        {products.length > 0 ? (
          <div
            className={`grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8 mt-8`}
          >
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onProductSelect}
                wishlist={wishlist}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-xl font-medium text-gray-900">
              No Matching Products
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              {searchQuery ||
              (filters &&
                (filters.selectedCategory !== "All" ||
                  filters.selectedSize !== "All"))
                ? `Try adjusting your search or filters.`
                : "No products available in this collection."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductGrid;
