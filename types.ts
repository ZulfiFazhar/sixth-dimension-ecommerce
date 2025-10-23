export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  imageUrls: string[];
  sizes: string[];
  colors: string[];
  isNew?: boolean;
  description?: string;
  collection?: 'Artist' | 'Room 501';
}

export type Page = 'home' | 'new-arrivals' | 'artist-collection' | 'room-501-collection' | 'shopping-bag' | 'checkout' | 'order-confirmation' | 'wishlist' | 'profile' | 'order-tracking' | 'order-details';

export interface BagItem {
  id: string; // Composite ID like `${productId}-${size}-${color}`
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered';

export interface ConfirmedOrder {
  orderId: string;
  items: BagItem[];
  total: number;
  date: string;
  status: OrderStatus;
}