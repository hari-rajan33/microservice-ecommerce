import { Button } from '@/app/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-1 bg-white/20 rounded-full text-sm">
              Limited Time Offer
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl">
              Super Sale
              <br />
              <span className="font-bold">Up to 50% Off</span>
            </h1>
            <p className="text-lg text-blue-50">
              Discover amazing deals on your favorite products. Shop now and save big on electronics, fashion, and more!
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                View Deals
              </Button>
            </div>
          </div>
          <div className="relative h-[400px] hidden md:block">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1585144860131-245d551c77f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBzaG9wcGluZyUyMGVjb21tZXJjZSUyMGJhbm5lcnxlbnwxfHx8fDE3NzAwMTU1OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Shopping"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
