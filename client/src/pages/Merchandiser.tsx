import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

const products = [
  {
    id: "1",
    name: "GA T-Shirt Premium",
    price: "Rp 299.000",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "2",
    name: "GA Hoodie Exclusive",
    price: "Rp 499.000",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "3",
    name: "GA Accessories Pack",
    price: "Rp 199.000",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  },
  {
    id: "4",
    name: "GA Premium Bundle",
    price: "Rp 799.000",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
  }
];

export default function Merchandiser() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading } = useAuth();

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

  if (isLoading) {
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
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-6">Merchandise Store</h1>
        
        {/* Featured Banner */}
        <div className="bg-gradient-to-r from-ga-red to-red-700 rounded-lg p-6 mb-6 text-white">
          <h2 className="text-xl font-bold mb-2">Limited Edition Collection</h2>
          <p className="text-sm opacity-90 mb-4">Get exclusive Gerbang Astral merchandise</p>
          <button className="bg-white text-ga-red px-4 py-2 rounded-lg font-medium text-sm" data-testid="button-shop-now">
            Shop Now
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-4">
          {products.map((product) => (
            <div key={product.id} className="bg-gray-800 rounded-lg overflow-hidden" data-testid={`product-${product.id}`}>
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-32 object-cover" 
              />
              <div className="p-3">
                <h3 className="text-sm font-medium mb-1">{product.name}</h3>
                <p className="text-ga-red font-semibold text-sm">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
