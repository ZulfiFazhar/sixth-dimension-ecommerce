import React, { useState, useEffect, useRef } from "react";
import {
  SearchIcon,
  UserIcon,
  ShoppingBagIcon,
  MenuIcon,
  XIcon,
  HeartIcon,
} from "./icons";
import type { Page } from "../../types";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNavigate: (page: Page) => void;
  bagItemCount: number;
  wishlistCount: number;
}

const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  onNavigate,
  bagItemCount,
  wishlistCount,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBagAnimating, setIsBagAnimating] = useState(false);
  const prevBagCountRef = useRef(bagItemCount);
  const [isWishlistAnimating, setIsWishlistAnimating] = useState(false);
  const isInitialWishlistMount = useRef(true);

  useEffect(() => {
    // Animate bag icon only when items are added, not removed or on initial load
    if (bagItemCount > prevBagCountRef.current) {
      setIsBagAnimating(true);
      const timer = setTimeout(() => setIsBagAnimating(false), 500); // Match animation duration
      return () => clearTimeout(timer);
    }
    prevBagCountRef.current = bagItemCount;
  }, [bagItemCount]);

  useEffect(() => {
    // Animate wishlist icon on add or remove, but not on initial load
    if (isInitialWishlistMount.current) {
      isInitialWishlistMount.current = false;
    } else {
      setIsWishlistAnimating(true);
      const timer = setTimeout(() => setIsWishlistAnimating(false), 500);
      return () => clearTimeout(timer);
    }
  }, [wishlistCount]);

  const handleNavClick = (page: Page) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 hover:text-gray-900"
            >
              {isMobileMenuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <button
              onClick={() => handleNavClick("home")}
              className="text-2xl font-serif font-bold text-gray-900"
            >
              SixthDimension
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:space-x-8">
            <button
              onClick={() => handleNavClick("home")}
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
            >
              Shop All
            </button>
            <button
              onClick={() => handleNavClick("new-arrivals")}
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
            >
              New Arrivals
            </button>
            <button
              onClick={() => handleNavClick("artist-collection")}
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
            >
              Artist Collection
            </button>
            <button
              onClick={() => handleNavClick("room-501-collection")}
              className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
            >
              Room 501 Collection
            </button>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              {isSearchOpen ? (
                <div className="relative animate-fade-in-right">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-32 md:w-48 h-9 pl-10 pr-4 text-sm bg-gray-100 border border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent transition-all duration-300"
                    autoFocus
                    onBlur={() => {
                      if (!searchQuery) setIsSearchOpen(false);
                    }}
                  />
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <SearchIcon className="w-5 h-5 text-gray-500" />
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
                  aria-label="Open search"
                >
                  <SearchIcon className="w-5 h-5" />
                </button>
              )}
            </div>
            <button
              onClick={() => onNavigate("profile")}
              className="text-gray-600 hover:text-gray-900 transition-colors duration-200"
              aria-label="My account"
            >
              <UserIcon className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate("wishlist")}
              className={`text-gray-600 hover:text-gray-900 transition-colors duration-200 relative ${
                isWishlistAnimating ? "animate-bounce-short" : ""
              }`}
              aria-label={`Wishlist with ${wishlistCount} items`}
            >
              <HeartIcon className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-gray-800 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>
            <button
              onClick={() => onNavigate("shopping-bag")}
              className={`text-gray-600 hover:text-gray-900 transition-colors duration-200 relative ${
                isBagAnimating ? "animate-bounce-short" : ""
              }`}
              aria-label={`Shopping bag with ${bagItemCount} items`}
            >
              <ShoppingBagIcon className="w-5 h-5" />
              {bagItemCount > 0 && (
                <span className="absolute -top-1 -right-1.5 bg-gray-800 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {bagItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white shadow-lg">
          <nav className="flex flex-col space-y-1 px-2 pt-2 pb-3">
            <button
              onClick={() => handleNavClick("home")}
              className="block text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
            >
              Shop All
            </button>
            <button
              onClick={() => handleNavClick("new-arrivals")}
              className="block text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
            >
              New Arrivals
            </button>
            <button
              onClick={() => handleNavClick("artist-collection")}
              className="block text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
            >
              Artist Collection
            </button>
            <button
              onClick={() => handleNavClick("room-501-collection")}
              className="block text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50"
            >
              Room 501 Collection
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
