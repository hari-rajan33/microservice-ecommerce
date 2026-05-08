import { Search, ShoppingCart, User, Heart, Menu } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
  onSearchChange: (query: string) => void;
}

export function Header({ cartItemsCount, onCartClick, onSearchChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-blue-600">ShopHub</span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <Input
                type="search"
                placeholder="Search for products, brands and more..."
                className="w-full pl-10 pr-4 py-6 rounded-sm border-gray-300"
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-6">
            <Button variant="ghost" className="flex items-center gap-2">
              <User className="h-5 w-5" />
              <span className="hidden lg:inline">Account</span>
            </Button>
            <Button variant="ghost" className="flex items-center gap-2">
              <Heart className="h-5 w-5" />
              <span className="hidden lg:inline">Wishlist</span>
            </Button>
            <Button 
              variant="ghost" 
              className="flex items-center gap-2 relative"
              onClick={onCartClick}
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="hidden lg:inline">Cart</span>
              {cartItemsCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500">
                  {cartItemsCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Navigation Categories */}
        <nav className="flex items-center gap-6 py-3 border-t overflow-x-auto">
          <Button variant="ghost" className="text-sm whitespace-nowrap">
            <Menu className="h-4 w-4 mr-2" />
            All Categories
          </Button>
          <Button variant="ghost" className="text-sm whitespace-nowrap">Electronics</Button>
          <Button variant="ghost" className="text-sm whitespace-nowrap">Fashion</Button>
          <Button variant="ghost" className="text-sm whitespace-nowrap">Home & Kitchen</Button>
          <Button variant="ghost" className="text-sm whitespace-nowrap">Sports</Button>
          <Button variant="ghost" className="text-sm whitespace-nowrap">Books</Button>
          <Button variant="ghost" className="text-sm whitespace-nowrap">Beauty</Button>
          <Button variant="ghost" className="text-sm whitespace-nowrap">Toys</Button>
        </nav>
      </div>
    </header>
  );
}
