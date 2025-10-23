import React from "react";
import ImageWithSkeleton from "./ImageWithSkeleton";

const categories = [
  {
    name: "Tops",
    imageUrl:
      "https://sixthdimension.shop/wp-content/uploads/2025/08/65C326E8-68D4-48C5-ADE3-FA0564446039-1600x2000.jpeg",
  },
  {
    name: "Dresses",
    imageUrl:
      "https://sixthdimension.shop/wp-content/uploads/2025/08/38EB6010-9FD4-4314-8EBA-7C6777D120E5-1600x2000.jpeg",
  },
  {
    name: "Sweater",
    imageUrl:
      "https://sixthdimension.shop/wp-content/uploads/2025/08/9AF97FDD-A285-4719-992F-B7ADFE06657C-1600x2000.jpeg",
  },
  {
    name: "Bottoms",
    imageUrl:
      "https://sixthdimension.shop/wp-content/uploads/2025/08/DAE32099-02D7-4979-B35E-EE1BA29E92C8-1600x2000.jpeg",
  },
  {
    name: "Accessories",
    imageUrl:
      "https://sixthdimension.shop/wp-content/smush-webp/2025/09/52B6002A-F61A-4D1D-852D-A8973CDED818-1600x2000.jpeg.webp",
  },
  {
    name: "Swimwear",
    imageUrl:
      "https://sixthdimension.shop/wp-content/uploads/2025/04/26edde50-b3dd-47c1-814b-916ee1b8a7aa-1601x2000.jpeg",
  },
];

interface CategoryGridProps {
  onCategorySelect: (category: string) => void;
}

const CategoryGrid: React.FC<CategoryGridProps> = ({ onCategorySelect }) => {
  return (
    <div className="bg-gray-50">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-serif font-bold tracking-tight text-center text-gray-900 mb-12">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:gap-8">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => onCategorySelect(category.name)}
              className="group relative text-white rounded-lg overflow-hidden shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-gray-800"
            >
              <div className="absolute inset-0">
                <ImageWithSkeleton
                  src={category.imageUrl}
                  alt={`Shop ${category.name}`}
                  className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gray-900 bg-opacity-40 group-hover:bg-opacity-50 transition-colors duration-300"></div>
              <div className="relative w-full h-80 p-6 flex flex-col items-start text-left justify-end">
                <h3 className="text-2xl font-serif font-semibold">
                  {category.name}
                </h3>
                <p className="mt-1 text-sm font-medium underline">Shop Now</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryGrid;
