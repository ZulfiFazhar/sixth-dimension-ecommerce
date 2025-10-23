
import React from 'react';

interface ProductFiltersProps {
  categories: string[];
  sizes: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedSize: string;
  onSizeChange: (size: string) => void;
  onClearFilters: () => void;
  productCount: number;
  sortOption?: string;
  onSortChange?: (option: string) => void;
}

interface FilterButtonProps {
    label: string;
    isSelected: boolean;
    onClick: () => void;
}

const FilterButton: React.FC<FilterButtonProps> = ({ label, isSelected, onClick }) => (
    <button
        onClick={onClick}
        aria-pressed={isSelected}
        className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ease-in-out transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 ${
            isSelected
                ? 'bg-gray-900 text-white shadow-md border border-gray-900'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 hover:scale-105'
        }`}
    >
        {label}
    </button>
);

const sortOptions = [
    { value: 'default', label: 'Default' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
];

const ProductFilters: React.FC<ProductFiltersProps> = ({
  categories,
  sizes,
  selectedCategory,
  onCategoryChange,
  selectedSize,
  onSizeChange,
  onClearFilters,
  productCount,
  sortOption,
  onSortChange,
}) => {
  return (
    <div className="mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex-1">
                <h3 className="text-base font-semibold text-gray-900 mb-3">Category</h3>
                <div className="flex flex-wrap gap-2">
                    <FilterButton label="All" isSelected={selectedCategory === 'All'} onClick={() => onCategoryChange('All')} />
                    {categories.map((category) => (
                        <FilterButton key={category} label={category} isSelected={selectedCategory === category} onClick={() => onCategoryChange(category)} />
                    ))}
                </div>
            </div>
             <div className="flex-1">
                <h3 className="text-base font-semibold text-gray-900 mb-3">Size</h3>
                <div className="flex flex-wrap gap-2">
                    <FilterButton label="All" isSelected={selectedSize === 'All'} onClick={() => onSizeChange('All')} />
                    {sizes.map((size) => (
                        <FilterButton key={size} label={size} isSelected={selectedSize === size} onClick={() => onSizeChange(size)} />
                    ))}
                </div>
            </div>
            {onSortChange && sortOption && (
                 <div className="flex-1">
                    <h3 className="text-base font-semibold text-gray-900 mb-3">Sort by</h3>
                    <div className="flex flex-wrap gap-2">
                        {sortOptions.map(option => (
                             <FilterButton 
                                key={option.value} 
                                label={option.label} 
                                isSelected={sortOption === option.value} 
                                onClick={() => onSortChange(option.value)} 
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
        <div className="mt-6 flex justify-between items-center border-t border-gray-200 pt-4">
             <p className="text-sm text-gray-500">{productCount} products</p>
             <button
                onClick={onClearFilters}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 hover:underline transition-all duration-200"
            >
                Clear Filters
            </button>
        </div>
    </div>
  );
};

export default ProductFilters;
