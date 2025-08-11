import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";

interface Product {
  nama_produk: string;
  gambar_url: string;
  harga: string;
}

export default function Merchandiser() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [cartCount] = useState(3);
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

  // Fetch products
  const { data: products, isLoading: productsLoading } = useQuery({
    queryKey: ["products"],
    queryFn: async (): Promise<Product[]> => {
      const response = await fetch("https://script.google.com/macros/s/AKfycbwPKF71F1cCmj8ed6A5GeRBq_p9Xh9AJ3zjf3NNqHcnFxzdN7UIhbbX9qkXiXanjtxvYw/exec");
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      return response.json();
    }
  });

  const categories = ["Semua", "T-Shirt", "Hoodie", "Topi", "Aksesoris"];

  const getDiscountPercentage = (index: number) => {
    const discounts = ["-20%", "-17%", "-19%", "-18%", "-15%", "-25%"];
    return discounts[index % discounts.length];
  };

  const getRating = (index: number) => {
    const ratings = [4.8, 4.9, 4.7, 4.6, 4.5, 4.9];
    return ratings[index % ratings.length];
  };

  const getSoldCount = (index: number) => {
    const counts = ["2.1k", "1.5k", "3.2k", "1.8k", "2.7k", "1.9k"];
    return counts[index % counts.length];
  };

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (isLoading || productsLoading) {
    return (
      <div className="min-h-screen bg-ga-dark text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-ga-red border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-ga-dark text-white pb-20">
      {/* Header */}
      <div className="flex items-center justify-between p-4 pb-2">
        <h1 className="text-2xl font-bold">Merchandiser</h1>
        <div className="flex items-center space-x-4">
          <button className="text-gray-400 hover:text-white">
            <i className="fas fa-search text-xl"></i>
          </button>
          <button className="relative text-gray-400 hover:text-white" data-testid="button-cart">
            <i className="fas fa-shopping-cart text-xl"></i>
            <span className="absolute -top-2 -right-2 bg-ga-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      <div className="px-4">
        {/* Categories */}
        <div className="flex space-x-3 mb-4 overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                activeCategory === category
                  ? "bg-ga-red text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
              data-testid={`category-${category.toLowerCase()}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Flash Sale Banner */}
        <div className="bg-gradient-to-r from-ga-red via-purple-600 to-purple-700 rounded-lg p-4 mb-6 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-xl font-bold mb-1">Flash Sale Horror Edition</h2>
            <p className="text-sm opacity-90 mb-3">Diskon hingga 50% untuk koleksi supernatural!</p>
            <div className="flex items-center space-x-4">
              <span className="text-sm">Berakhir dalam:</span>
              <div className="flex space-x-2">
                <div className="bg-black bg-opacity-30 px-2 py-1 rounded text-sm font-bold">12</div>
                <span>:</span>
                <div className="bg-black bg-opacity-30 px-2 py-1 rounded text-sm font-bold">34</div>
                <span>:</span>
                <div className="bg-black bg-opacity-30 px-2 py-1 rounded text-sm font-bold">56</div>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -mr-16 -mt-16"></div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-4">
          {(products || []).map((product, index) => (
            <div key={index} className="bg-gray-800 rounded-lg overflow-hidden relative" data-testid={`product-${index}`}>
              {/* Discount Badge */}
              <div className="absolute top-2 left-2 bg-ga-red text-white text-xs px-2 py-1 rounded z-10">
                {getDiscountPercentage(index)}
              </div>
              
              {/* Favorite Button */}
              <button className="absolute top-2 right-2 text-gray-300 hover:text-white z-10">
                <i className="fas fa-heart"></i>
              </button>

              <img 
                src={product.gambar_url} 
                alt={product.nama_produk} 
                className="w-full h-40 object-cover" 
              />
              
              <div className="p-3">
                <h3 className="text-sm font-medium mb-2 line-clamp-2">{product.nama_produk}</h3>
                
                {/* Rating */}
                <div className="flex items-center mb-2">
                  <i className="fas fa-star text-yellow-400 text-xs mr-1"></i>
                  <span className="text-xs text-gray-300 mr-1">{getRating(index)}</span>
                  <span className="text-xs text-gray-500">• {getSoldCount(index)} terjual</span>
                </div>
                
                {/* Price */}
                <div className="mb-3">
                  <p className="text-ga-red font-semibold text-sm">{product.harga}</p>
                  <p className="text-xs text-gray-500 line-through">Rp 399.000</p>
                </div>
                
                {/* Add to Cart Button */}
                <button 
                  className="w-full bg-ga-red text-white py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
                  data-testid={`add-cart-${index}`}
                >
                  + Keranjang
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
