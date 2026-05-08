import { useState } from 'react';
import { Header } from '@/app/components/Header';
import { HeroSection } from '@/app/components/HeroSection';
import { CategoryGrid } from '@/app/components/CategoryGrid';
import { ProductCard, Product } from '@/app/components/ProductCard';
import { CartSidebar } from '@/app/components/CartSidebar';
import { Footer } from '@/app/components/Footer';
import { Toaster } from '@/app/components/ui/sonner';
import { toast } from 'sonner';

// Mock product data
const products: Product[] = [
  {
    id: 1,
    name: 'Premium Wireless Smartphone - Latest Model with 5G',
    price: 799.99,
    originalPrice: 999.99,
    rating: 4.5,
    reviews: 2543,
    image: 'https://images.unsplash.com/photo-1548877395-599a9eb55747?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwZWxlY3Ryb25pY3MlMjBnYWRnZXR8ZW58MXx8fHwxNzcwMTAxNDE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    inStock: true,
    category: 'Smartphones',
  },
  {
    id: 2,
    name: 'Ultra-Thin Laptop - High Performance, 15.6" Display',
    price: 1299.99,
    originalPrice: 1599.99,
    rating: 4.7,
    reviews: 1876,
    image: 'https://images.unsplash.com/photo-1642943038577-eb4a59549766?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcwMDU3OTc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    inStock: true,
    category: 'Laptops',
  },
  {
    id: 3,
    name: 'Noise Cancelling Headphones - Studio Quality Sound',
    price: 249.99,
    originalPrice: 349.99,
    rating: 4.8,
    reviews: 3421,
    image: 'https://images.unsplash.com/photo-1764557159396-419b85356035?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFkcGhvbmVzJTIwYXVkaW8lMjBlbGVjdHJvbmljc3xlbnwxfHx8fDE3NzAxMDk4Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    inStock: true,
    category: 'Headphones',
  },
  {
    id: 4,
    name: 'Smart Fitness Watch - Heart Rate & GPS Tracking',
    price: 199.99,
    originalPrice: 299.99,
    rating: 4.4,
    reviews: 1654,
    image: 'https://images.unsplash.com/photo-1758525747606-bd5d801ca87b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHdhdGNoJTIwd2VhcmFibGUlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MDA0MjA3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    inStock: true,
    category: 'Smartwatches',
  },
  {
    id: 5,
    name: 'Professional DSLR Camera - 24MP with 4K Video',
    price: 899.99,
    originalPrice: 1199.99,
    rating: 4.9,
    reviews: 987,
    image: 'https://images.unsplash.com/photo-1769779395207-250bbc897ff9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBwaG90b2dyYXBoeSUyMGVxdWlwbWVudHxlbnwxfHx8fDE3NzAwMzgxODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    inStock: true,
    category: 'Cameras',
  },
  {
    id: 6,
    name: 'True Wireless Earbuds - Premium Sound Quality',
    price: 149.99,
    originalPrice: 199.99,
    rating: 4.6,
    reviews: 4532,
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGVhcmJ1ZHN8ZW58MXx8fHwxNzcwMDAyNDQ5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    inStock: true,
    category: 'Headphones',
  },
  {
    id: 7,
    name: 'Premium Tablet - 11" Display, All-Day Battery',
    price: 599.99,
    originalPrice: 749.99,
    rating: 4.7,
    reviews: 2134,
    image: 'https://images.unsplash.com/photo-1769603795371-ad63bd85d524?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWJsZXQlMjBkZXZpY2UlMjBlbGVjdHJvbmljfGVufDF8fHx8MTc3MDAzNTk5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    inStock: true,
    category: 'Tablets',
  },
  {
    id: 8,
    name: 'Next-Gen Gaming Console - 4K Gaming Experience',
    price: 499.99,
    rating: 4.9,
    reviews: 5621,
    image: 'https://images.unsplash.com/photo-1695028644151-1ec92bae9fb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb25zb2xlJTIwY29udHJvbGxlcnxlbnwxfHx8fDE3NzAwNjM0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    inStock: true,
    category: 'Gaming',
  },
  {
    id: 9,
    name: 'Designer Fashion Collection - Premium Cotton Blend',
    price: 79.99,
    originalPrice: 129.99,
    rating: 4.3,
    reviews: 823,
    image: 'https://images.unsplash.com/photo-1619525741464-f854903c17c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmclMjBhcHBhcmVsfGVufDF8fHx8MTc3MDA0NDkwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    inStock: true,
    category: 'Fashion',
  },
  {
    id: 10,
    name: 'Smart Home Appliance - WiFi Enabled Kitchen System',
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.5,
    reviews: 1234,
    image: 'https://images.unsplash.com/photo-1630699144994-8342162d81f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwYXBwbGlhbmNlJTIwa2l0Y2hlbnxlbnwxfHx8fDE3NzAxMDk4NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    inStock: true,
    category: 'Home & Kitchen',
  },
  {
    id: 11,
    name: 'Professional Fitness Equipment - Complete Home Gym',
    price: 449.99,
    originalPrice: 599.99,
    rating: 4.6,
    reviews: 567,
    image: 'https://images.unsplash.com/photo-1658848507056-24ba67502b1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBmaXRuZXNzJTIwZXF1aXBtZW50fGVufDF8fHx8MTc3MDA0NDkwMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    inStock: true,
    category: 'Sports',
  },
  {
    id: 12,
    name: 'Portable Bluetooth Speaker - 360° Sound',
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.4,
    reviews: 2341,
    image: 'https://images.unsplash.com/photo-1764557159396-419b85356035?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFkcGhvbmVzJTIwYXVkaW8lMjBlbGVjdHJvbmljc3xlbnwxfHx8fDE3NzAxMDk4Njd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    inStock: true,
    category: 'Audio',
  },
];

interface CartItem extends Product {
  quantity: number;
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(products);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        toast.success('Quantity updated in cart');
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      toast.success('Added to cart');
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: number, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
    toast.success('Item removed from cart');
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.category.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header
        cartItemsCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onSearchChange={handleSearchChange}
      />

      <main className="flex-1">
        <HeroSection />
        <CategoryGrid />

        {/* Products Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-bold mb-2">
                  {searchQuery ? `Search Results for "${searchQuery}"` : 'Featured Products'}
                </h2>
                <p className="text-gray-600">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
                </p>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl text-gray-500 mb-4">No products found</p>
                <p className="text-gray-400">Try adjusting your search or browse our categories</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      <Toaster position="bottom-right" />
    </div>
  );
}
