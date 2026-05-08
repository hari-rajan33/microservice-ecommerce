import { Card } from '@/app/components/ui/card';
import { 
  Smartphone, 
  Laptop, 
  Headphones, 
  Watch, 
  Camera, 
  Shirt,
  Home,
  Dumbbell
} from 'lucide-react';

const categories = [
  { name: 'Smartphones', icon: Smartphone, color: 'bg-blue-100 text-blue-600' },
  { name: 'Laptops', icon: Laptop, color: 'bg-purple-100 text-purple-600' },
  { name: 'Headphones', icon: Headphones, color: 'bg-pink-100 text-pink-600' },
  { name: 'Smartwatches', icon: Watch, color: 'bg-green-100 text-green-600' },
  { name: 'Cameras', icon: Camera, color: 'bg-orange-100 text-orange-600' },
  { name: 'Fashion', icon: Shirt, color: 'bg-red-100 text-red-600' },
  { name: 'Home & Kitchen', icon: Home, color: 'bg-yellow-100 text-yellow-600' },
  { name: 'Sports', icon: Dumbbell, color: 'bg-teal-100 text-teal-600' },
];

export function CategoryGrid() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.name}
                className="p-6 flex flex-col items-center justify-center gap-3 cursor-pointer hover:shadow-lg transition-all group"
              >
                <div className={`p-4 rounded-full ${category.color} group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-center text-gray-700">
                  {category.name}
                </span>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
